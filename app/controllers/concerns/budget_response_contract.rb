# frozen_string_literal: true

module BudgetResponseContract
  extend ActiveSupport::Concern

  private
    def budget_json(budget, message: nil)
      data = {
        id: budget.id,
        budget_id: budget.id,
        amount: format_decimal(budget.amount),
        formatted_amount: budget.formatted_amount,
        period: budget.period,
        starts_on: budget.starts_on&.iso8601,
        ends_on: budget.ends_on&.iso8601,
        alert_threshold: budget.alert_threshold,
        alert_enabled: budget.alert_enabled,
        notification_channel: budget.notification_channel,
        category: category_json(budget.category),
        category_id: budget.category_id,
        current_spend: format_decimal(budget.current_spend),
        remaining_amount: format_decimal(budget.remaining_amount),
        percent_used: budget.percent_used,
        status_label: budget.status_label,
        created_at: budget.created_at&.iso8601,
        updated_at: budget.updated_at&.iso8601
      }
      data[:message] = message if message
      data
    end
end
