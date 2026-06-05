# frozen_string_literal: true

class BudgetAlertMailer < ApplicationMailer
  def budget_alert
    alert(params.fetch(:user), params.fetch(:budget_alert))
  end

  def alert(user, budget_alert)
    @user = user
    @budget_alert = budget_alert
    @budget = budget_alert.budget
    mail(to: user.email, subject: "Budget alert: #{@budget.category&.name}") do |format|
      format.text { render plain: @budget_alert.message }
    end
  end
end
