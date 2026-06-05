# frozen_string_literal: true

module Api
  class DashboardController < BaseController
    include ExpenseResponseContract
    include BudgetResponseContract

    def summary
      org = require_organization! or return
      range = dashboard_range
      expenses = scoped_expenses(org).where(date: range[:start_date]..range[:end_date])
      total = expenses.sum(:amount).to_d
      render json: {
        kpis: { total_spending: money(total), expense_count: expenses.count, average_expense: money(expenses.count.positive? ? total / expenses.count : 0) },
        category_distribution: category_distribution(expenses, total),
        spending_trends: spending_trends(expenses),
        budget_vs_actual: Budget.where(organization: org).includes(:category).map { |budget| budget_json(budget) },
        alerts: BudgetAlert.where(organization: org).order(triggered_at: :desc).limit(10).map { |alert| alert_json(alert) },
        recent_expenses: expenses.includes(:category, :user).order(date: :desc, id: :desc).limit(10).map { |expense| expense_json(expense) },
        date_range: { range: params[:range].presence || "custom", start_date: range[:start_date].iso8601, end_date: range[:end_date].iso8601 }
      }
    end

    private
      def dashboard_range
        today = Date.current
        case params[:range]
        when "last_7_days"
          { start_date: today - 6.days, end_date: today }
        when "this_month"
          { start_date: today.beginning_of_month, end_date: today.end_of_month }
        else
          { start_date: parse_date(params[:start_date]) || today.beginning_of_month, end_date: parse_date(params[:end_date]) || today.end_of_month }
        end
      end

      def scoped_expenses(org)
        scope = Expense.where(organization: org)
        admin?(org) ? scope : scope.where(user: current_user)
      end

      def category_distribution(expenses, total)
        expenses.joins(:category).group("categories.id", "categories.name").sum(:amount).map do |(_id, name), amount|
          percentage = total.positive? ? ((amount.to_d / total) * 100).round(2).to_f : 0.0
          { category_name: name, amount: money(amount), percentage: percentage, tooltip_label: "#{name}: #{money(amount)} (#{percentage}%)" }
        end
      end

      def spending_trends(expenses)
        sums = expenses.group(:date).sum(:amount).sort.to_h
        return [] if sums.empty?

        max = sums.values.max
        min = sums.values.min
        sums.map do |date, amount|
          { period: date.iso8601, amount: money(amount), is_peak: amount == max, is_trough: amount == min, tooltip_label: "#{date.iso8601}: #{money(amount)}" }
        end
      end

      def alert_json(alert)
        { id: alert.id, message: alert.message, status: alert.status, delivery_channel: alert.delivery_channel, triggered_at: alert.triggered_at&.iso8601 }
      end

      def parse_date(value)
        Date.parse(value.to_s) if value.present?
      rescue ArgumentError
        nil
      end

      def money(value)
        format_decimal(value)
      end
  end
end
