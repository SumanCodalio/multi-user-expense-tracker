# frozen_string_literal: true

require "test_helper"
require_relative "../../support/expense_tracker_test_helpers"

class Api::CategoriesControllerTest < Rhino::TestCase::ControllerTest
  include ExpenseTrackerTestHelpers

  def setup
    @user, @organization = create_org_user(role_name: "member")
    sign_in @user
  end

  # AC-19 AC-20 AC-21 AC-83: users can list create and rename categories with prototype keys
  # Verifies: users can list create and rename categories with prototype keys
  test "AC-19 AC-20 AC-21 AC-83: users can list create and rename categories with prototype keys" do
    default = create_category_for(@organization, name: "Food", is_default: true, color: "#22c55e", icon: "utensils", sort_order: 1)

    get_api "/api/categories"
    assert_response_ok
    assert_includes response.body, default.name
    assert_includes response.body, "is_default"
    assert_includes response.body, "color"
    assert_includes response.body, "icon"

    post_api "/api/categories", params: { name: "Office Supplies", organization_id: @organization.id, color: "#3b82f6", icon: "briefcase" }
    assert_response_ok
    assert_equal "Office Supplies", parsed_json.fetch("name")

    patch_api "/api/categories/#{parsed_json.fetch("id")}", params: { name: "Office & Supplies" }
    assert_response_ok
    assert_equal "Office & Supplies", parsed_json.fetch("name")
  end

  # AC-22 AC-80: custom category deletion is allowed only when no expenses are assigned
  # Verifies: custom category deletion is allowed only when no expenses are assigned
  test "AC-22 AC-80: custom category deletion is allowed only when no expenses are assigned" do
    assigned = create_category_for(@organization, name: "Meals")
    unassigned = create_category_for(@organization, name: "Training")
    create_expense_for(@organization, @user, category: assigned)

    delete_api "/api/categories/#{assigned.id}"
    assert_response_unprocessable
    assert_match(/assigned|expense/i, response.body)

    assert_difference "Category.count", -1 do
      delete_api "/api/categories/#{unassigned.id}"
    end
    assert_response_ok
  end

  # AC-23: category cannot be removed from an existing expense through update
  # Verifies: category cannot be removed from an existing expense through update
  test "AC-23: category cannot be removed from an existing expense through update" do
    expense = create_expense_for(@organization, @user)

    patch_api "/api/expenses/#{expense.id}", params: { category_id: nil }

    assert_response_unprocessable
    assert_match(/category/i, response.body)
  end
end
