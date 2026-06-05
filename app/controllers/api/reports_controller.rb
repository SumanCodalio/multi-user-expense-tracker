# frozen_string_literal: true

module Api
  class ReportsController < BaseController
    include ExpenseResponseContract

    def financial
      org = require_organization! or return
      if team_scope? && !admin?(org)
        return render json: { error: "Forbidden" }, status: :forbidden
      end

      range = report_range
      expenses = Expense.includes(:category, :user).where(organization: org, date: range[:start_date]..range[:end_date])
      expenses = expenses.where(user_id: params[:user_id]) if params[:user_id].present?
      expenses = expenses.where(category_id: params[:category_id]) if params[:category_id].present?
      expenses = expenses.where(user: current_user) unless admin?(org) && team_scope?
      render json: report_json(expenses, range)
    end

    private
      def team_scope?
        params[:scope] == "team" || params[:user_filter] == "all" || params[:user_id].present?
      end

      def report_range
        today = Date.current
        { start_date: parse_date(params[:start_date]) || today.beginning_of_month, end_date: parse_date(params[:end_date]) || today.end_of_month }
      end

      def report_json(expenses, range)
        total = expenses.sum(:amount).to_d
        {
          summary: { total_spending: format_decimal(total), expense_count: expenses.count, average_expense: format_decimal(expenses.count.positive? ? total / expenses.count : 0) },
          category_totals: expenses.joins(:category).group("categories.name").sum(:amount).map { |name, amount| { category: name, amount: format_decimal(amount) } },
          trend_buckets: expenses.group(:date).sum(:amount).sort.map { |date, amount| { period: date.iso8601, amount: format_decimal(amount) } },
          expenses: expenses.order(:date).map { |expense| expense_json(expense) },
          filters: { start_date: range[:start_date].iso8601, end_date: range[:end_date].iso8601, category_id: params[:category_id], user_id: params[:user_id], user_filter: params[:user_filter], scope: params[:scope] },
          formatted_title: "Financial Report #{range[:start_date].iso8601} to #{range[:end_date].iso8601}"
        }
      end

      def parse_date(value)
        Date.parse(value.to_s) if value.present?
      rescue ArgumentError
        nil
      end
  end
end
