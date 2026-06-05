# frozen_string_literal: true

require "test_helper"

class PreferencesAndBillingTest < ActiveSupport::TestCase
  # AC-90: organization preferences persist currency timezone notifications and limits
  # Verifies: organization preferences persist currency timezone notifications and limits
  test "AC-90: organization preferences persist currency timezone notifications and limits" do
    preference = build(:organization_preference)

    assert preference.valid?, preference.errors.full_messages.to_sentence
    assert_equal "USD", preference.currency
    assert_equal "America/New_York", preference.timezone
    assert_equal "YYYY-MM-DD", preference.date_format
    assert preference.email_notifications?
    assert_equal 10_000, preference.monthly_records_limit
    assert_equal 25, preference.active_users_limit
    assert_equal preference.organization, preference.rhino_owner_base
  end

  # AC-55 AC-57 AC-90: user preferences persist notification accessibility and budget alert opt-in settings
  # Verifies: user preferences persist notification accessibility and budget alert opt-in settings
  test "AC-55 AC-57 AC-90: user preferences persist notification accessibility and budget alert opt-in settings" do
    preference = build(:user_preference)

    assert preference.valid?, preference.errors.full_messages.to_sentence
    assert preference.email_notifications?
    assert preference.weekly_summary?
    assert preference.budget_alerts_enabled?
    assert_not preference.high_contrast?
    assert_equal "normal", preference.text_scale
    assert_not preference.reduced_motion?
    assert_equal preference.organization, preference.rhino_owner_base
  end

  # AC-90: subscription and invoice resources are organization scoped billing records
  # Verifies: subscription and invoice resources are organization scoped billing records
  test "AC-90: subscription and invoice resources are organization scoped billing records" do
    organization = create(:organization)
    subscription = build(:expense_tracker_subscription, organization: organization)
    invoice = build(:billing_invoice, organization: organization, subscription: subscription)

    assert subscription.valid?, subscription.errors.full_messages.to_sentence
    assert_equal "Team", subscription.plan_name
    assert_equal "active", subscription.status
    assert_equal 2900, subscription.price_cents
    assert_equal organization, subscription.rhino_owner_base

    assert invoice.valid?, invoice.errors.full_messages.to_sentence
    assert_equal "INV-2026-0001", invoice.invoice_number
    assert_equal "paid", invoice.status
    assert_match(/INV-2026-0001\.pdf/, invoice.download_url)
    assert_equal subscription, invoice.subscription
    assert_equal organization, invoice.rhino_owner_base
  end
end
