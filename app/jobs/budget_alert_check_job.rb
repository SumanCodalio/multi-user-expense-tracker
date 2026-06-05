# frozen_string_literal: true

class BudgetAlertCheckJob < ApplicationJob
  queue_as :default

  def perform
    Budget.includes(:organization, :category).where(alert_enabled: true).find_each do |budget|
      percent = budget.percent_used
      next if percent < (budget.alert_threshold || 80).to_f
      next unless alert_recipient_exists?(budget.organization)
      next if duplicate_alert?(budget, percent)

      create_alert_for(budget, percent)
    end
  end

  def alert_recipient_exists?(organization)
    UserPreference.where(organization: organization, budget_alerts_enabled: true).exists?
  end

  private
    def duplicate_alert?(budget, percent)
      BudgetAlert.where(budget: budget, organization: budget.organization).where("triggered_at >= ?", 24.hours.ago).where(threshold_percent: alert_threshold_for(budget, percent)).exists?
    end

    def create_alert_for(budget, percent)
      threshold = alert_threshold_for(budget, percent)
      amount_over = BigDecimal(budget.current_spend.to_s) - BigDecimal(budget.amount.to_s)
      alert = BudgetAlert.create!(organization: budget.organization, budget: budget, threshold_percent: threshold, spending_amount: budget.current_spend, budget_amount: budget.amount, amount_over: amount_over.positive? ? amount_over : 0, message: message_for(budget, threshold, amount_over), delivery_channel: budget.notification_channel.presence || "in_app", status: "pending", triggered_at: Time.current)
      deliver_alert(alert)
    end

    def alert_threshold_for(budget, percent)
      percent >= 100 ? 100 : (budget.alert_threshold || 80).to_i
    end

    def message_for(budget, threshold, amount_over)
      if threshold >= 100
        "#{budget.category&.name} budget exceeded by #{format('%.2f', amount_over.to_d)}"
      else
        "#{budget.category&.name} budget reached #{threshold}% threshold"
      end
    end

    def deliver_alert(alert)
      return if alert.delivery_channel == "in_app"

      alert.organization.users.find_each do |user|
        next unless UserPreference.find_or_create_by!(organization: alert.organization, user: user).budget_alerts_enabled?

        BudgetAlertMailer.alert(user, alert).deliver_later
      end
      alert.update!(status: "delivered", delivered_at: Time.current)
    end
end
