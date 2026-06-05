# frozen_string_literal: true

require "test_helper"
require_relative "../support/expense_tracker_test_helpers"

class ExpensePolicyTest < ActiveSupport::TestCase
  include ExpenseTrackerTestHelpers

  def setup
    @owner, @organization = create_org_user(role_name: "member")
    @other_member, = create_org_user(role_name: "member", organization: @organization)
    @admin, = create_org_user(role_name: "admin", organization: @organization)
    @category = create_category_for(@organization)
    @own_expense = create_expense_for(@organization, @owner, category: @category)
    @other_expense = create_expense_for(@organization, @other_member, category: @category)
  end

  # AC-79: member policy allows index show update destroy only for own expenses
  # Verifies: member policy allows index show update destroy only for own expenses
  test "AC-79: member policy allows index show update destroy only for own expenses" do
    assert ExpensePolicy.new(@owner, @own_expense).show?
    assert ExpensePolicy.new(@owner, @own_expense).update?
    assert ExpensePolicy.new(@owner, @own_expense).destroy?

    assert_not ExpensePolicy.new(@owner, @other_expense).show?
    assert_not ExpensePolicy.new(@owner, @other_expense).update?
    assert_not ExpensePolicy.new(@owner, @other_expense).destroy?
  end

  # AC-79: admin policy allows managing all organization expenses
  # Verifies: admin policy allows managing all organization expenses
  test "AC-79: admin policy allows managing all organization expenses" do
    assert ExpensePolicy.new(@admin, @own_expense).show?
    assert ExpensePolicy.new(@admin, @own_expense).update?
    assert ExpensePolicy.new(@admin, @own_expense).destroy?
    assert ExpensePolicy.new(@admin, @other_expense).show?
    assert ExpensePolicy.new(@admin, @other_expense).update?
    assert ExpensePolicy.new(@admin, @other_expense).destroy?
  end

  # AC-79: expense policy scope filters members to own records and admins to organization records
  # Verifies: expense policy scope filters members to own records and admins to organization records
  test "AC-79: expense policy scope filters members to own records and admins to organization records" do
    member_ids = ExpensePolicy::Scope.new(@owner, Expense.all).resolve.pluck(:id)
    admin_ids = ExpensePolicy::Scope.new(@admin, Expense.all).resolve.pluck(:id)

    assert_includes member_ids, @own_expense.id
    assert_not_includes member_ids, @other_expense.id
    assert_includes admin_ids, @own_expense.id
    assert_includes admin_ids, @other_expense.id
  end
end
