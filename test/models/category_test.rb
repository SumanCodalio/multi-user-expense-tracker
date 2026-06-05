# frozen_string_literal: true

require "test_helper"
require_relative "../support/expense_tracker_test_helpers"

class CategoryTest < ActiveSupport::TestCase
  include ExpenseTrackerTestHelpers

  # AC-19 AC-80: predefined categories are modeled per organization
  # Verifies: predefined categories are modeled per organization
  test "AC-19 AC-80: predefined categories are modeled per organization" do
    organization = create(:organization)
    default = Category.new(name: "Food", is_default: true, organization: organization)

    assert default.valid?, default.errors.full_messages.to_sentence
    assert_equal organization, default.organization
    assert default.is_default?
    assert_respond_to default, :color
    assert_respond_to default, :icon
    assert_respond_to default, :sort_order
    assert_respond_to default, :archived_at
    assert_equal organization, default.rhino_owner_base
  end

  # AC-20 AC-21: custom categories can be created and renamed
  # Verifies: custom categories can be created and renamed
  test "AC-20 AC-21: custom categories can be created and renamed" do
    category = create(:category, name: "Office Supplies")

    assert_equal "Office Supplies", category.name
    assert category.update(name: "Office & Supplies"), category.errors.full_messages.to_sentence
    assert_equal "Office & Supplies", category.reload.name
  end

  # AC-22 AC-80: a custom category assigned to an expense cannot be deleted
  # Verifies: a custom category assigned to an expense cannot be deleted
  test "AC-22 AC-80: a custom category assigned to an expense cannot be deleted" do
    user, organization = create_org_user(role_name: "member")
    category = create_category_for(organization, name: "Meals")
    create_expense_for(organization, user, category: category)

    assert_no_difference "Category.count" do
      assert_not category.destroy, "Expected assigned custom category destruction to be blocked"
    end
    assert category.errors[:base].any?, "Expected deletion error explaining assigned expenses"
  end

  # AC-22: an unassigned custom category can be deleted
  # Verifies: an unassigned custom category can be deleted
  test "AC-22: an unassigned custom category can be deleted" do
    category = create(:category, is_default: false)

    assert_difference "Category.count", -1 do
      assert category.destroy, category.errors.full_messages.to_sentence
    end
  end
end
