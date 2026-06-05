# frozen_string_literal: true

require "test_helper"

class BudgetAlertTest < ActiveSupport::TestCase
  # AC-55 AC-56 AC-58 AC-59: budget alerts store threshold exceeded amounts message and delivery status
  # Verifies: budget alerts store threshold exceeded amounts message and delivery status
  test "AC-55 AC-56 AC-58 AC-59: budget alerts store threshold exceeded amounts message and delivery status" do
    alert = build(:budget_alert,
                  threshold_percent: 80,
                  spending_amount: 650,
                  budget_amount: 500,
                  amount_over: 150,
                  delivery_channel: "email",
                  status: "pending",
                  message: "Food budget exceeded by $150.00")

    assert alert.valid?, alert.errors.full_messages.to_sentence
    assert_equal 80, alert.threshold_percent
    assert_equal BigDecimal("150"), BigDecimal(alert.amount_over.to_s)
    assert_match(/Food budget/, alert.message)
    assert_match(/150/, alert.message)
    assert_equal "email", alert.delivery_channel
    assert_equal "pending", alert.status
    assert_equal alert.budget.organization, alert.organization
  end
end
