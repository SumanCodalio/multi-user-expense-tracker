# frozen_string_literal: true

module Api
  class ExpensesController < BaseController
    include ExpenseResponseContract

    def index
      org = require_organization! or return
      expenses = Expense.includes(:category, :user).where(organization: org)
      expenses = expenses.where(user: current_user) unless admin?(org)
      render json: { results: expenses.order(date: :desc, id: :desc).map { |expense| expense_json(expense) }, total: expenses.count }
    end

    def show
      expense = find_expense or return
      return render_forbidden unless can_access_expense?(expense)

      render json: expense_json(expense)
    end

    def create
      org = require_organization! or return
      expense = Expense.new(expense_params)
      expense.organization = org
      expense.user = current_user unless admin?(org) && params[:user_id].present?
      if expense.save
        render json: expense_json(expense, message: "Expense created successfully")
      else
        render_validation_errors(expense)
      end
    end

    def update
      expense = find_expense or return
      return render_forbidden unless can_access_expense?(expense)

      if expense.update(expense_params.except(:organization_id))
        render json: expense_json(expense, message: "Expense updated successfully")
      else
        render_validation_errors(expense)
      end
    end

    def destroy
      expense = find_expense or return
      return render_forbidden unless can_access_expense?(expense)

      if expense.destroy
        render json: expense_json(expense, message: "Expense deleted successfully")
      else
        render_validation_errors(expense)
      end
    end

    private
      def expense_params
        params.permit(:amount, :date, :description, :merchant, :notes, :status, :receipt_url, :category_id, :user_id, :organization_id, :receipt)
      end

      def find_expense
        Expense.includes(:category, :user).find(params[:id])
      rescue ActiveRecord::RecordNotFound
        render json: { error: "Not found" }, status: :not_found
        nil
      end

      def can_access_expense?(expense)
        return false unless member_of?(expense.organization)

        admin?(expense.organization) || expense.user_id == current_user.id
      end

      def render_forbidden
        render json: { error: "Forbidden" }, status: :forbidden
      end
  end
end
