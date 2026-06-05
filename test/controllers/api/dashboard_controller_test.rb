# frozen_string_literal: true

require "test_helper"
require_relative "../../support/expense_tracker_test_helpers"

class Api::DashboardControllerTest < Rhino::TestCase::ControllerTest
  include ExpenseTrackerTestHelpers

  def setup
    @user, @organization = create_org_user(role_name: "member")
    @food = create_category_for(@organization, name: "Food")
    @travel = create_category_for(@organization, name: "Travel")
    sign_in @user
  end

  # AC-30 AC-31 AC-32 AC-33 AC-35 AC-36 AC-37 AC-38 AC-39 AC-82: summary returns chart-ready analytics
  # Verifies: summary returns chart-ready analytics
  test "AC-30 AC-31 AC-32 AC-33 AC-35 AC-36 AC-37 AC-38 AC-39 AC-82: summary returns chart-ready analytics" do
    create_expense_for(@organization, @user, category: @food, amount: 100, date: Date.new(2026, 6, 1), description: "Groceries")
    create_expense_for(@organization, @user, category: @travel, amount: 300, date: Date.new(2026, 6, 8), description: "Flight")

    get_api "/api/dashboard/summary", params: { start_date: "2026-06-01", end_date: "2026-06-30" }

    assert_response_ok
    assert_json_keys parsed_json, :kpis, :category_distribution, :spending_trends, :budget_vs_actual, :alerts, :recent_expenses, :date_range
    assert_equal "2026-06-01", parsed_json.dig("date_range", "start_date")
    assert_equal "2026-06-30", parsed_json.dig("date_range", "end_date")
    assert_includes parsed_json.fetch("category_distribution").map { |row| row.fetch("category_name") }, "Food"
    assert_json_keys parsed_json.fetch("category_distribution").first, :amount, :percentage, :tooltip_label
    assert_json_keys parsed_json.fetch("spending_trends").first, :period, :amount, :is_peak, :is_trough, :tooltip_label
  end

  # AC-40 AC-41 AC-42 AC-43 AC-44: date range filters all dashboard graphs and is echoed back
  # Verifies: date range filters all dashboard graphs and is echoed back
  test "AC-40 AC-41 AC-42 AC-43 AC-44: date range filters all dashboard graphs and is echoed back" do
    create_expense_for(@organization, @user, category: @food, amount: 25, date: Date.new(2026, 5, 20), description: "Outside range")
    create_expense_for(@organization, @user, category: @food, amount: 75, date: Date.new(2026, 6, 2), description: "Inside range")

    get_api "/api/dashboard/summary", params: { range: "custom", start_date: "2026-06-01", end_date: "2026-06-07" }

    assert_response_ok
    assert_equal "custom", parsed_json.dig("date_range", "range")
    assert_equal "2026-06-01", parsed_json.dig("date_range", "start_date")
    assert_equal "2026-06-07", parsed_json.dig("date_range", "end_date")
    assert_includes parsed_json.to_s, "Inside range"
    assert_not_includes parsed_json.to_s, "Outside range"
  end

  # AC-50 AC-51 AC-52 AC-54 AC-82 AC-84: summary includes budget-vs-actual indicators
  # Verifies: summary includes budget-vs-actual indicators
  test "AC-50 AC-51 AC-52 AC-54 AC-82 AC-84: summary includes budget-vs-actual indicators" do
    budget = create(:budget, organization: @organization, category: @food, amount: 100, period: "monthly", alert_threshold: 80)
    create_expense_for(@organization, @user, category: @food, amount: 120)

    get_api "/api/dashboard/summary", params: { start_date: "2026-06-01", end_date: "2026-06-30" }

    assert_response_ok
    row = parsed_json.fetch("budget_vs_actual").detect { |budget_row| budget_row.fetch("budget_id") == budget.id }
    assert row, "Expected budget #{budget.id} in dashboard budget_vs_actual data"
    assert_json_keys row, :current_spend, :remaining_amount, :percent_used, :status_label
    assert_equal "exceeded", row.fetch("status_label")
  end
end
