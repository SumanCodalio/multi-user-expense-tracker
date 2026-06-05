# frozen_string_literal: true

require "test_helper"
require_relative "../support/expense_tracker_test_helpers"

class UsersRoleInvitePolicyTest < ActiveSupport::TestCase
  include ExpenseTrackerTestHelpers

  # AC-1 AC-3 AC-4 AC-6 AC-77: only organization admins manage invites
  # Verifies: only organization admins manage invites
  test "AC-1 AC-3 AC-4 AC-6 AC-77: only organization admins manage invites" do
    admin, organization = create_org_user(role_name: "admin")
    member, = create_org_user(role_name: "member", organization: organization)
    invite = UsersRoleInvite.new(email: "policy@example.test", organization: organization, role: role_record("member"))

    assert UsersRoleInvitePolicy.new(admin, invite).create?
    assert UsersRoleInvitePolicy.new(admin, invite).show?
    assert UsersRoleInvitePolicy.new(admin, invite).destroy?

    assert_not UsersRoleInvitePolicy.new(member, invite).create?
    assert_not UsersRoleInvitePolicy.new(member, invite).show?
    assert_not UsersRoleInvitePolicy.new(member, invite).destroy?
  end

  # AC-77: invite policy scope never exposes invites outside the user's organization
  # Verifies: invite policy scope never exposes invites outside the user's organization
  test "AC-77: invite policy scope never exposes invites outside the user's organization" do
    admin, organization = create_org_user(role_name: "admin")
    current_invite = UsersRoleInvite.create!(email: "current@example.test", organization: organization, role: role_record("member"))
    other_org = create(:organization)
    other_invite = UsersRoleInvite.create!(email: "other@example.test", organization: other_org, role: role_record("member"))

    ids = UsersRoleInvitePolicy::Scope.new(admin, UsersRoleInvite.all).resolve.pluck(:id)

    assert_includes ids, current_invite.id
    assert_not_includes ids, other_invite.id
  end
end
