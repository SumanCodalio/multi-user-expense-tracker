# frozen_string_literal: true

require "test_helper"
require_relative "../../support/expense_tracker_test_helpers"

class Api::BudgetsControllerTest < Rhino::TestCase::ControllerTest
  include ExpenseTrackerTestHelpers

  def setup
    @user, @organization = create_org_user(role_name: "member")
    @category = create_category_for(@organization, name: "Food")
    sign_in @user
  end

  # AC-45 AC-46 AC-59: users create category budgets with amount period and alert threshold
  # Verifies: users create category budgets with amount period and alert threshold
  test "AC-45 AC-46 AC-59: users create category budgets with amount period and alert threshold" do
    post_api "/api/budgets", params: {
      organization_id: @organization.id,
      category_id: @category.id,
      amount: "500.00",
      period: "monthly",
      starts_on: "2026-06-01",
      ends_on: "2026-06-30",
      alert_enabled: true,
      alert_threshold: 80,
      notification_channel: "email"
    }

    assert_response_ok
    assert_json_keys parsed_json, :id, :category, :amount, :period, :alert_threshold, :alert_enabled, :notification_channel
    assert_equal "monthly", parsed_json.fetch("period")
    assert_equal 80, parsed_json.fetch("alert_threshold")
  end

  # AC-47: users can set budgets for multiple categories simultaneously
  # Verifies: users can set budgets for multiple categories simultaneously
  test "AC-47: users can set budgets for multiple categories simultaneously" do
    travel = create_category_for(@organization, name: "Travel")

    post_api "/api/budgets/bulk", params: {
      budgets: [
        { category_id: @category.id, amount: "500.00", period: "monthly" },
        { category_id: travel.id, amount: "300.00", period: "monthly" }
      ]
    }

    assert_response_ok
    assert_equal 2, parsed_json.fetch("results").size
    assert_includes response.body, "Food"
    assert_includes response.body, "Travel"
  end

  # AC-48: users edit and delete existing budgets
  # Verifies: users edit and delete existing budgets
  test "AC-48: users edit and delete existing budgets" do
    budget = create(:budget, organization: @organization, category: @category, amount: 100, period: "weekly")

    patch_api "/api/budgets/#{budget.id}", params: { amount: "250.00", period: "monthly" }
    assert_response_ok
    assert_equal "monthly", parsed_json.fetch("period")

    assert_difference "Budget.count", -1 do
      delete_api "/api/budgets/#{budget.id}"
    end
    assert_response_ok
  end

  # AC-49: setting a budget for a nonexistent category returns validation errors
  # Verifies: setting a budget for a nonexistent category returns validation errors
  test "AC-49: setting a budget for a nonexistent category returns validation errors" do
    post_api "/api/budgets", params: { organization_id: @organization.id, category_id: -123, amount: "100.00", period: "monthly" }

    assert_response_unprocessable
    assert_match(/category/i, response.body)
  end

  # AC-50 AC-51 AC-52 AC-53 AC-54 AC-84: budget index returns computed tracking metrics
  # Verifies: budget index returns computed tracking metrics
  test "AC-50 AC-51 AC-52 AC-53 AC-54 AC-84: budget index returns computed tracking metrics" do
    budget = create(:budget, organization: @organization, category: @category, amount: 500, period: "monthly", alert_threshold: 80)
    create_expense_for(@organization, @user, category: @category, amount: 425)

    get_api "/api/budgets/#{budget.id}"

    assert_response_ok
    assert_json_keys parsed_json, :current_spend, :remaining_amount, :percent_used, :status_label
    assert_equal "425.00", parsed_json.fetch("current_spend")
    assert_equal "75.00", parsed_json.fetch("remaining_amount")
    assert_equal 85.0, parsed_json.fetch("percent_used")
    assert_equal "near_limit", parsed_json.fetch("status_label")
  end
end
