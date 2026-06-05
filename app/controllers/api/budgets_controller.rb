# frozen_string_literal: true

module Api
  class BudgetsController < BaseController
    include ExpenseResponseContract
    include BudgetResponseContract

    def index
      org = require_organization! or return
      budgets = Budget.includes(:category).where(organization: org).order(:id)
      render json: { results: budgets.map { |budget| budget_json(budget) }, total: budgets.count }
    end

    def show
      budget = find_budget or return
      render json: budget_json(budget)
    end

    def create
      org = require_organization! or return
      budget = Budget.new(budget_params)
      budget.organization = org
      if budget.save
        render json: budget_json(budget, message: "Budget created successfully")
      else
        render_validation_errors(budget)
      end
    end

    def update
      budget = find_budget or return
      if budget.update(budget_params.except(:organization_id))
        render json: budget_json(budget, message: "Budget updated successfully")
      else
        render_validation_errors(budget)
      end
    end

    def destroy
      budget = find_budget or return
      if budget.destroy
        render json: budget_json(budget, message: "Budget deleted successfully")
      else
        render_validation_errors(budget)
      end
    end

    private
      def budget_params
        params.permit(:amount, :period, :starts_on, :ends_on, :alert_threshold, :alert_enabled, :notification_channel, :category_id, :organization_id)
      end

      def find_budget
        org = require_organization! or return
        org.budgets.find(params[:id])
      rescue ActiveRecord::RecordNotFound
        render json: { error: "Not found" }, status: :not_found
        nil
      end
  end
end
