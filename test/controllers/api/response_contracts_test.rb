# frozen_string_literal: true

require "test_helper"
require_relative "../../support/expense_tracker_test_helpers"

class Api::ResponseContractsTest < Rhino::TestCase::ControllerTest
  include ExpenseTrackerTestHelpers

  def setup
    @user, @organization = create_org_user(role_name: "admin")
    @category = create_category_for(@organization, name: "Food", color: "#22c55e", icon: "utensils", sort_order: 1)
    @expense = create_expense_for(@organization, @user, category: @category, amount: 12.34, receipt_url: "https://receipts.example.test/one.pdf")
    @budget = create(:budget, organization: @organization, category: @category, amount: 100, period: "monthly")
    sign_in @user
  end

  # AC-83: expense serializer emits exact prototype keys and formatted values
  # Verifies: expense serializer emits exact prototype keys and formatted values
  test "AC-83: expense serializer emits exact prototype keys and formatted values" do
    get_api "/api/expenses/#{@expense.id}"

    assert_response_ok
    assert_json_keys parsed_json, :id, :amount, :amount_cents, :formatted_amount, :date, :description, :merchant, :notes,
                     :status, :receipt_url, :category, :user, :organization_id, :created_at, :updated_at
    assert_match(/^\$\d+\.\d{2}$/, parsed_json.fetch("formatted_amount"))
  end

  # AC-83 AC-84: category and budget serializers emit prototype keys and computed values
  # Verifies: category and budget serializers emit prototype keys and computed values
  test "AC-83 AC-84: category and budget serializers emit prototype keys and computed values" do
    get_api "/api/categories/#{@category.id}"
    assert_response_ok
    assert_json_keys parsed_json, :id, :name, :is_default, :color, :icon, :sort_order, :archived_at, :expense_count, :budget_count

    get_api "/api/budgets/#{@budget.id}"
    assert_response_ok
    assert_json_keys parsed_json, :id, :amount, :formatted_amount, :period, :starts_on, :ends_on, :alert_threshold,
                     :alert_enabled, :notification_channel, :category, :current_spend, :remaining_amount, :percent_used, :status_label
  end

  # AC-83 AC-86 AC-90: report and billing serializers emit prototype keys
  # Verifies: report and billing serializers emit prototype keys
  test "AC-83 AC-86 AC-90: report and billing serializers emit prototype keys" do
    get_api "/api/reports/financial", params: { start_date: "2026-06-01", end_date: "2026-06-30" }
    assert_response_ok
    assert_json_keys parsed_json, :summary, :category_totals, :trend_buckets, :expenses, :filters

    subscription = create(:expense_tracker_subscription, organization: @organization)
    invoice = create(:billing_invoice, organization: @organization, subscription: subscription)

    get_api "/api/subscriptions/#{subscription.id}"
    assert_response_ok
    assert_json_keys parsed_json, :id, :plan_name, :status, :price_cents, :formatted_price, :currency, :active_users_limit, :monthly_records_limit

    get_api "/api/billing_invoices/#{invoice.id}"
    assert_response_ok
    assert_json_keys parsed_json, :id, :invoice_number, :invoice_date, :amount_cents, :formatted_amount, :currency, :status, :download_url
  end
end
