# frozen_string_literal: true

require "test_helper"
require_relative "../../support/expense_tracker_test_helpers"

class Api::ReportsControllerTest < Rhino::TestCase::ControllerTest
  include ExpenseTrackerTestHelpers

  def setup
    @admin, @organization = create_org_user(role_name: "admin")
    @member, = create_org_user(role_name: "member", organization: @organization)
    @other_member, = create_org_user(role_name: "member", organization: @organization)
    @category = create_category_for(@organization, name: "Food")
    sign_in @admin
  end

  # AC-60 AC-61 AC-62 AC-63 AC-64 AC-86: financial report preview returns formatted summary category trends and rows
  # Verifies: financial report preview returns formatted summary category trends and rows
  test "AC-60 AC-61 AC-62 AC-63 AC-64 AC-86: financial report preview returns formatted summary category trends and rows" do
    create_expense_for(@organization, @member, category: @category, amount: 50, date: Date.new(2026, 6, 2), merchant: "Cafe", notes: "Breakfast")

    get_api "/api/reports/financial", params: { start_date: "2026-06-01", end_date: "2026-06-30", category_id: @category.id, user_id: @member.id }

    assert_response_ok
    assert_json_keys parsed_json, :summary, :category_totals, :trend_buckets, :expenses, :filters, :formatted_title
    assert_json_keys parsed_json.fetch("summary"), :total_spending, :expense_count, :average_expense
    assert_json_keys parsed_json.fetch("expenses").first, :date, :amount, :category, :description, :merchant, :notes, :user
    assert_includes parsed_json.fetch("formatted_title"), "2026-06-01"
  end

  # AC-70 AC-71 AC-72 AC-74 AC-88: admin reports support all-user and individual filters constrained to current organization
  # Verifies: admin reports support all-user and individual filters constrained to current organization
  test "AC-70 AC-71 AC-72 AC-74 AC-88: admin reports support all-user and individual filters constrained to current organization" do
    create_expense_for(@organization, @member, category: @category, amount: 50, description: "Member expense")
    create_expense_for(@organization, @other_member, category: @category, amount: 75, description: "Other member expense")
    external_user, external_org = create_org_user(role_name: "member")
    create_expense_for(external_org, external_user, amount: 999, description: "External org expense")

    get_api "/api/reports/financial", params: { scope: "team", user_filter: "all" }
    assert_response_ok
    assert_includes response.body, "Member expense"
    assert_includes response.body, "Other member expense"
    assert_not_includes response.body, "External org expense"

    get_api "/api/reports/financial", params: { scope: "team", user_id: @member.id }
    assert_response_ok
    assert_includes response.body, "Member expense"
    assert_not_includes response.body, "Other member expense"
  end

  # AC-70 AC-71 AC-74 AC-88: members cannot request all-user team reports
  # Verifies: members cannot request all-user team reports
  test "AC-70 AC-71 AC-74 AC-88: members cannot request all-user team reports" do
    sign_in @member

    get_api "/api/reports/financial", params: { scope: "team", user_filter: "all" }

    assert_response_forbidden
  end
end
