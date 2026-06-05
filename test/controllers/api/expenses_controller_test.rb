# frozen_string_literal: true

require "test_helper"
require_relative "../../support/expense_tracker_test_helpers"

class Api::ExpensesControllerTest < Rhino::TestCase::ControllerTest
  include ExpenseTrackerTestHelpers

  def setup
    @member, @organization = create_org_user(role_name: "member")
    @admin, = create_org_user(role_name: "admin", organization: @organization)
    @other_member, = create_org_user(role_name: "member", organization: @organization)
    @category = create_category_for(@organization, name: "Food")
  end

  # AC-14 AC-15 AC-16 AC-17 AC-18 AC-81: member creates expense and receives list JSON with receipt link
  # Verifies: member creates expense and receives list JSON with receipt link
  test "AC-14 AC-15 AC-16 AC-17 AC-18 AC-81: member creates expense and receives list JSON with receipt link" do
    sign_in @member

    post_api "/api/expenses", params: {
      amount: "123.45",
      date: "2026-06-15",
      description: "Airport parking",
      merchant: "Airport Garage",
      notes: "Trip receipt #ABC",
      category_id: @category.id,
      user_id: @member.id,
      organization_id: @organization.id,
      receipt_url: "https://receipts.example.test/parking.pdf"
    }

    assert_response_ok
    assert_json_keys parsed_json, :id, :amount, :date, :description, :merchant, :notes, :category, :user, :receipt_url
    assert_equal "Airport parking", parsed_json.fetch("description")
    assert_equal "https://receipts.example.test/parking.pdf", parsed_json.fetch("receipt_url")

    get_api "/api/expenses"
    assert_response_ok
    assert_includes parsed_json.to_s, "Airport parking"
    assert_includes parsed_json.to_s, "Food"
  end

  # AC-17 AC-23: creating an expense without required fields returns validation errors
  # Verifies: creating an expense without required fields returns validation errors
  test "AC-17 AC-23: creating an expense without required fields returns validation errors" do
    sign_in @member

    post_api "/api/expenses", params: { organization_id: @organization.id, user_id: @member.id }

    assert_response_unprocessable
    assert_match(/amount/i, response.body)
    assert_match(/date/i, response.body)
    assert_match(/description/i, response.body)
    assert_match(/category/i, response.body)
  end

  # AC-24 AC-25 AC-26: member lists own expenses and can show full details
  # Verifies: member lists own expenses and can show full details
  test "AC-24 AC-25 AC-26: member lists own expenses and can show full details" do
    sign_in @member
    own = create_expense_for(@organization, @member, category: @category, description: "Own lunch")
    create_expense_for(@organization, @other_member, category: @category, description: "Coworker lunch")

    get_api "/api/expenses"
    assert_response_ok
    assert_includes response.body, "Own lunch"
    assert_not_includes response.body, "Coworker lunch"

    get_api "/api/expenses/#{own.id}"
    assert_response_ok
    assert_json_keys parsed_json, :id, :amount, :date, :category, :description, :merchant, :notes, :receipt_url
    assert_equal "Own lunch", parsed_json.fetch("description")
  end

  # AC-27 AC-28 AC-29: member updates and deletes own expense with success confirmation
  # Verifies: member updates and deletes own expense with success confirmation
  test "AC-27 AC-28 AC-29: member updates and deletes own expense with success confirmation" do
    sign_in @member
    expense = create_expense_for(@organization, @member, category: @category)
    travel = create_category_for(@organization, name: "Travel")

    patch_api "/api/expenses/#{expense.id}", params: {
      amount: "88.10",
      date: "2026-07-04",
      category_id: travel.id,
      description: "Taxi fare",
      merchant: "City Taxi",
      notes: "Updated after audit"
    }

    assert_response_ok
    assert_equal "Taxi fare", parsed_json.fetch("description")
    assert_match(/updated|success/i, response.body)

    assert_difference "Expense.count", -1 do
      delete_api "/api/expenses/#{expense.id}"
    end
    assert_response_ok
    assert_match(/deleted|success/i, response.body)
  end

  # AC-79: members cannot show update or destroy expenses owned by other users
  # Verifies: members cannot show update or destroy expenses owned by other users
  test "AC-79: members cannot show update or destroy expenses owned by other users" do
    sign_in @member
    other_expense = create_expense_for(@organization, @other_member, category: @category)

    get_api "/api/expenses/#{other_expense.id}"
    assert_response_forbidden

    patch_api "/api/expenses/#{other_expense.id}", params: { description: "Blocked" }
    assert_response_forbidden

    delete_api "/api/expenses/#{other_expense.id}"
    assert_response_forbidden
  end

  # AC-79: admins can manage all expenses in their organization but not another organization
  # Verifies: admins can manage all expenses in their organization but not another organization
  test "AC-79: admins can manage all expenses in their organization but not another organization" do
    sign_in @admin
    teammate_expense = create_expense_for(@organization, @other_member, category: @category, description: "Team expense")
    other_user, other_org = create_org_user(role_name: "member")
    other_expense = create_expense_for(other_org, other_user)

    get_api "/api/expenses/#{teammate_expense.id}"
    assert_response_ok

    patch_api "/api/expenses/#{teammate_expense.id}", params: { description: "Admin updated" }
    assert_response_ok
    assert_equal "Admin updated", teammate_expense.reload.description

    get_api "/api/expenses/#{other_expense.id}"
    assert_response_forbidden
  end

  # AC-81: expense update accepts a receipt attachment or receipt_url and returns receipt link
  # Verifies: expense update accepts a receipt attachment or receipt_url and returns receipt link
  test "AC-81: expense update accepts a receipt attachment or receipt_url and returns receipt link" do
    sign_in @member
    expense = create_expense_for(@organization, @member, category: @category)

    patch_api "/api/expenses/#{expense.id}", params: { receipt_url: "https://receipts.example.test/updated.pdf" }

    assert_response_ok
    assert_equal "https://receipts.example.test/updated.pdf", parsed_json.fetch("receipt_url")
  end

  # AC-79: unauthenticated users cannot access expenses
  # Verifies: unauthenticated users cannot access expenses
  test "AC-79: unauthenticated users cannot access expenses" do
    get_api "/api/expenses"

    assert_response_unauthorized
  end
end
