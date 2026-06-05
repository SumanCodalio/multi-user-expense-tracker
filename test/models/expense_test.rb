# frozen_string_literal: true

require "test_helper"
require_relative "../support/expense_tracker_test_helpers"

class ExpenseTest < ActiveSupport::TestCase
  include ExpenseTrackerTestHelpers

  # AC-14 AC-16: expense records store amount date description merchant and notes
  # Verifies: expense records store amount date description merchant and notes
  test "AC-14 AC-16: expense records store amount date description merchant and notes" do
    user, organization = create_org_user(role_name: "member")
    category = create_category_for(organization)
    expense = Expense.new(
      organization: organization,
      user: user,
      category: category,
      amount: 123.45,
      date: Date.new(2026, 6, 15),
      description: "Airport parking",
      merchant: "Airport Garage",
      notes: "Trip receipt #ABC"
    )

    assert expense.valid?, expense.errors.full_messages.to_sentence
    assert_equal BigDecimal("123.45"), BigDecimal(expense.amount.to_s)
    assert_equal Date.new(2026, 6, 15), expense.date
    assert_equal "Airport parking", expense.description
    assert_equal "Airport Garage", expense.merchant
    assert_equal "Trip receipt #ABC", expense.notes
  end

  # AC-15 AC-23: every expense must belong to an organization scoped category
  # Verifies: every expense must belong to an organization scoped category
  test "AC-15 AC-23: every expense must belong to an organization scoped category" do
    user, organization = create_org_user(role_name: "member")
    expense = Expense.new(organization: organization, user: user, amount: 10, date: Date.current, description: "Missing category")

    assert_not expense.valid?
    assert expense.errors[:category].any?, "Expected category to be required"
  end

  # AC-17: required fields are validated before saving
  # Verifies: required fields are validated before saving
  test "AC-17: required fields are validated before saving" do
    expense = Expense.new

    assert_not expense.valid?
    assert expense.errors[:amount].any?
    assert expense.errors[:date].any?
    assert expense.errors[:description].any?
    assert expense.errors[:category].any?
    assert expense.errors[:user].any?
    assert expense.errors[:organization].any?
  end

  # AC-27: all editable expense fields can be changed
  # Verifies: all editable expense fields can be changed
  test "AC-27: all editable expense fields can be changed" do
    user, organization = create_org_user(role_name: "member")
    old_category = create_category_for(organization, name: "Meals")
    new_category = create_category_for(organization, name: "Travel")
    expense = create_expense_for(organization, user, category: old_category)

    assert expense.update(
      amount: 88.10,
      date: Date.new(2026, 7, 4),
      category: new_category,
      description: "Taxi fare",
      merchant: "City Taxi",
      notes: "Changed after audit"
    ), expense.errors.full_messages.to_sentence

    expense.reload
    assert_equal BigDecimal("88.1"), BigDecimal(expense.amount.to_s)
    assert_equal Date.new(2026, 7, 4), expense.date
    assert_equal new_category, expense.category
    assert_equal "Taxi fare", expense.description
    assert_equal "City Taxi", expense.merchant
    assert_equal "Changed after audit", expense.notes
  end

  # AC-81: expense supports receipt_url and an optional receipt attachment
  # Verifies: expense supports receipt_url and an optional receipt attachment
  test "AC-81: expense supports receipt_url and an optional receipt attachment" do
    user, organization = create_org_user(role_name: "member")
    expense = create_expense_for(organization, user, receipt_url: "https://receipts.example.test/r-123.pdf")

    assert_equal "https://receipts.example.test/r-123.pdf", expense.receipt_url
    assert_respond_to expense, :receipt
    assert_respond_to expense.receipt, :attach
  end

  # AC-79: expense ownership is rooted in its organization and user
  # Verifies: expense ownership is rooted in its organization and user
  test "AC-79: expense ownership is rooted in its organization and user" do
    user, organization = create_org_user(role_name: "member")
    expense = create_expense_for(organization, user)

    assert_equal organization, expense.organization
    assert_equal user, expense.user
    assert_equal organization, expense.rhino_owner_base
  end
end
