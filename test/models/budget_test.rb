# frozen_string_literal: true

require "test_helper"
require_relative "../support/expense_tracker_test_helpers"

class BudgetTest < ActiveSupport::TestCase
  include ExpenseTrackerTestHelpers

  # AC-45 AC-46: budget stores category amount period and alert settings
  # Verifies: budget stores category amount period and alert settings
  test "AC-45 AC-46: budget stores category amount period and alert settings" do
    organization = create(:organization)
    category = create_category_for(organization, name: "Food")
    budget = Budget.new(
      organization: organization,
      category: category,
      amount: 500,
      period: "monthly",
      starts_on: Date.new(2026, 6, 1),
      ends_on: Date.new(2026, 6, 30),
      alert_threshold: 80,
      alert_enabled: true,
      notification_channel: "email"
    )

    assert budget.valid?, budget.errors.full_messages.to_sentence
    assert_equal category, budget.category
    assert_equal "monthly", budget.period
    assert_equal 80, budget.alert_threshold
    assert budget.alert_enabled?
    assert_equal "email", budget.notification_channel
  end

  # AC-48: existing budgets can be edited and deleted
  # Verifies: existing budgets can be edited and deleted
  test "AC-48: existing budgets can be edited and deleted" do
    organization = create(:organization)
    category = create_category_for(organization)
    budget = create(:budget, organization: organization, category: category, amount: 100, period: "weekly")

    assert budget.update(amount: 250, period: "monthly"), budget.errors.full_messages.to_sentence
    assert_equal BigDecimal("250"), BigDecimal(budget.reload.amount.to_s)
    assert_difference "Budget.count", -1 do
      budget.destroy
    end
  end

  # AC-49: a budget cannot target a missing category
  # Verifies: a budget cannot target a missing category
  test "AC-49: a budget cannot target a missing category" do
    budget = Budget.new(organization: create(:organization), category: nil, amount: 100, period: "monthly")

    assert_not budget.valid?
    assert budget.errors[:category].any?
  end

  # AC-50 AC-51 AC-52 AC-54 AC-84: budget computes spend remaining percent and status
  # Verifies: budget computes spend remaining percent and status
  test "AC-50 AC-51 AC-52 AC-54 AC-84: budget computes spend remaining percent and status" do
    user, organization = create_org_user(role_name: "member")
    category = create_category_for(organization)
    budget = create(:budget, organization: organization, category: category, amount: 500, period: "monthly", alert_threshold: 80)
    create_expense_for(organization, user, category: category, amount: 425, date: Date.new(2026, 6, 10))

    assert_equal BigDecimal("425.0"), BigDecimal(budget.current_spend.to_s)
    assert_equal BigDecimal("75.0"), BigDecimal(budget.remaining_amount.to_s)
    assert_equal 85.0, budget.percent_used
    assert_equal "near_limit", budget.status_label
  end

  # AC-53: budget metrics update as expenses are logged
  # Verifies: budget metrics update as expenses are logged
  test "AC-53: budget metrics update as expenses are logged" do
    user, organization = create_org_user(role_name: "member")
    category = create_category_for(organization)
    budget = create(:budget, organization: organization, category: category, amount: 200, period: "monthly")

    assert_equal 0, budget.current_spend
    create_expense_for(organization, user, category: category, amount: 50)
    assert_equal BigDecimal("50.0"), BigDecimal(budget.reload.current_spend.to_s)
  end
end
