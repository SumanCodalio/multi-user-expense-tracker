# frozen_string_literal: true

module Api
  class BudgetsBulkController < BaseController
    include ExpenseResponseContract
    include BudgetResponseContract

    def create
      org = require_organization! or return
      budgets = []
      Array(params[:budgets]).each do |budget_attrs|
        budget = Budget.new(budget_attrs.permit(:category_id, :amount, :period, :starts_on, :ends_on, :alert_threshold, :alert_enabled, :notification_channel))
        budget.organization = org
        unless budget.save
          return render_validation_errors(budget)
        end
        budgets << budget
      end
      render json: { results: budgets.map { |budget| budget_json(budget) }, total: budgets.size }
    end
  end
end
