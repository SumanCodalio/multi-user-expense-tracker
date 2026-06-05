# frozen_string_literal: true

require "test_helper"
require_relative "../../support/expense_tracker_test_helpers"

class Api::UsersRolesControllerTest < Rhino::TestCase::ControllerTest
  include ExpenseTrackerTestHelpers

  def setup
    @admin, @organization = create_org_user(role_name: "admin")
    @member_role = role_record("member")
    @admin_role = role_record("admin")
    @member, = create_org_user(role_name: "member", organization: @organization)
    sign_in @admin
  end

  # AC-5 AC-6: GET /api/roles exposes predefined admin and member role choices
  # Verifies: GET /api/roles exposes predefined admin and member role choices
  test "AC-5 AC-6: GET /api/roles exposes predefined admin and member role choices" do
    get_api "/api/roles"

    assert_response_ok
    names = parsed_json.fetch("results", parsed_json).map { |role| role.fetch("name") }
    assert_includes names, "admin"
    assert_includes names, "member"
  end

  # AC-7: administrators can change a joined user's role
  # Verifies: administrators can change a joined user's role
  test "AC-7: administrators can change a joined user's role" do
    users_role = @member.users_roles.find_by!(organization: @organization)

    patch_api "/api/users_roles/#{users_role.id}", params: { role_id: @admin_role.id }

    assert_response_ok
    assert_equal "admin", parsed_json.dig("role", "name")
    assert_equal @admin_role, users_role.reload.role
  end

  # AC-8 AC-78: deleting the last admin users_role is rejected
  # Verifies: deleting the last admin users_role is rejected
  test "AC-8 AC-78: deleting the last admin users_role is rejected" do
    users_role = @admin.users_roles.find_by!(organization: @organization)

    delete_api "/api/users_roles/#{users_role.id}"

    assert_response_unprocessable
    assert_match(/last admin|administrator/i, response.body)
    assert UsersRole.exists?(users_role.id)
  end

  # AC-8 AC-78: demoting the last admin users_role is rejected
  # Verifies: demoting the last admin users_role is rejected
  test "AC-8 AC-78: demoting the last admin users_role is rejected" do
    users_role = @admin.users_roles.find_by!(organization: @organization)

    patch_api "/api/users_roles/#{users_role.id}", params: { role_id: @member_role.id }

    assert_response_unprocessable
    assert_match(/last admin|administrator/i, response.body)
    assert_equal "admin", users_role.reload.role.name
  end

  # AC-6: members are forbidden from managing other users' roles
  # Verifies: members are forbidden from managing other users' roles
  test "AC-6: members are forbidden from managing other users' roles" do
    sign_in @member
    admin_role_assignment = @admin.users_roles.find_by!(organization: @organization)

    patch_api "/api/users_roles/#{admin_role_assignment.id}", params: { role_id: @member_role.id }

    assert_response_forbidden
  end
end
