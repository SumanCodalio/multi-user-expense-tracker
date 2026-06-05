# frozen_string_literal: true

require "test_helper"
require_relative "../support/expense_tracker_test_helpers"

class BudgetAlertCheckJobTest < ActiveJob::TestCase
  include ActionMailer::TestHelper
  include ExpenseTrackerTestHelpers

  # AC-55 AC-56 AC-57 AC-58 AC-85: job creates threshold and exceeded alerts using user preferences
  # Verifies: job creates threshold and exceeded alerts using user preferences
  test "AC-55 AC-56 AC-57 AC-58 AC-85: job creates threshold and exceeded alerts using user preferences" do
    user, organization = create_org_user(role_name: "member")
    category = create_category_for(organization, name: "Food")
    create(:user_preference, user: user, organization: organization, budget_alerts_enabled: true, email_notifications: true)
    create(:budget, organization: organization, category: category, amount: 100, period: "monthly", alert_threshold: 80,
                    alert_enabled: true, notification_channel: "email")
    create_expense_for(organization, user, category: category, amount: 120)

    assert_emails 1 do
      assert_difference "BudgetAlert.count", 1 do
        BudgetAlertCheckJob.perform_now
      end
    end

    alert = BudgetAlert.order(:created_at).last
    assert_equal organization, alert.organization
    assert_equal "email", alert.delivery_channel
    assert_match(/Food/, alert.message)
    assert_match(/20|120|exceed/i, alert.message)
    assert_equal "delivered", alert.status
  end

  # AC-55 AC-85: job does not alert users who opted out of budget alerts
  # Verifies: job does not alert users who opted out of budget alerts
  test "AC-55 AC-85: job does not alert users who opted out of budget alerts" do
    user, organization = create_org_user(role_name: "member")
    category = create_category_for(organization, name: "Food")
    create(:user_preference, user: user, organization: organization, budget_alerts_enabled: false)
    create(:budget, organization: organization, category: category, amount: 100, period: "monthly", alert_threshold: 80, alert_enabled: true)
    create_expense_for(organization, user, category: category, amount: 95)

    assert_no_difference "BudgetAlert.count" do
      BudgetAlertCheckJob.perform_now
    end
  end
end
