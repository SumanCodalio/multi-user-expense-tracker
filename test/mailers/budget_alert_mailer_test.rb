# frozen_string_literal: true

require "test_helper"
require_relative "../support/expense_tracker_test_helpers"

class BudgetAlertMailerTest < ActionMailer::TestCase
  include ExpenseTrackerTestHelpers

  # AC-57 AC-58 AC-85: budget alert email states affected budget and amount over
  # Verifies: budget alert email states affected budget and amount over
  test "AC-57 AC-58 AC-85: budget alert email states affected budget and amount over" do
    user, organization = create_org_user(role_name: "member", email: "budget-user@example.test")
    category = create_category_for(organization, name: "Food")
    budget = create(:budget, organization: organization, category: category, amount: 100, period: "monthly")
    alert = create(:budget_alert, organization: organization, budget: budget, spending_amount: 125, budget_amount: 100, amount_over: 25,
                                  message: "Food budget exceeded by $25.00", delivery_channel: "email")

    email = BudgetAlertMailer.with(user: user, budget_alert: alert).budget_alert

    assert_emails 1 do
      email.deliver_now
    end
    assert_equal ["budget-user@example.test"], email.to
    assert_match(/Food/, email.body.to_s)
    assert_match(/25/, email.body.to_s)
    assert_match(/budget/i, email.subject)
  end
end
