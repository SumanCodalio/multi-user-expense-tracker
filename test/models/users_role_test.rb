# frozen_string_literal: true

require "test_helper"
require_relative "../support/expense_tracker_test_helpers"

class UsersRoleTest < ActiveSupport::TestCase
  include ExpenseTrackerTestHelpers

  # AC-5 AC-6: admin and member roles are records with distinct permissions
  # Verifies: admin and member roles are records with distinct permissions
  test "AC-5 AC-6: admin and member roles are records with distinct permissions" do
    admin = role_record("admin")
    member = role_record("member")

    assert_equal "admin", admin.name
    assert_equal "member", member.name
    assert_not_equal admin, member
  end

  # AC-7: an administrator can change a joined user's role record
  # Verifies: an administrator can change a joined user's role record
  test "AC-7: an administrator can change a joined user's role record" do
    member_user, organization = create_org_user(role_name: "member")
    users_role = member_user.users_roles.find_by!(organization: organization)

    assert users_role.update(role: role_record("admin")), users_role.errors.full_messages.to_sentence
    assert_equal "admin", users_role.reload.role.name
  end

  # AC-8 AC-78: the last admin in an organization cannot be demoted
  # Verifies: the last admin in an organization cannot be demoted
  test "AC-8 AC-78: the last admin in an organization cannot be demoted" do
    admin_user, organization = create_org_user(role_name: "admin")
    users_role = admin_user.users_roles.find_by!(organization: organization)

    assert_not users_role.update(role: role_record("member")), "Expected demoting the last admin to be blocked"
    assert users_role.errors[:base].any?, "Expected error explaining last admin safety"
    assert_equal "admin", users_role.reload.role.name
  end

  # AC-8 AC-78: the last admin in an organization cannot be deleted
  # Verifies: the last admin in an organization cannot be deleted
  test "AC-8 AC-78: the last admin in an organization cannot be deleted" do
    admin_user, organization = create_org_user(role_name: "admin")
    users_role = admin_user.users_roles.find_by!(organization: organization)

    assert_no_difference "UsersRole.count" do
      assert_not users_role.destroy, "Expected deleting the last admin to be blocked"
    end
    assert users_role.errors[:base].any?, "Expected error explaining last admin safety"
  end
end
