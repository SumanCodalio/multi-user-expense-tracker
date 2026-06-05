# frozen_string_literal: true

require "test_helper"
require_relative "../../support/expense_tracker_test_helpers"

class Api::UsersRoleInvitesControllerTest < Rhino::TestCase::ControllerTest
  include ActionMailer::TestHelper
  include ExpenseTrackerTestHelpers

  def setup
    @admin, @organization = create_org_user(role_name: "admin")
    @member_role = role_record("member")
    sign_in @admin
  end

  # AC-1 AC-2 AC-5 AC-77: admins create member invitations and send registration email
  # Verifies: admins create member invitations and send registration email
  test "AC-1 AC-2 AC-5 AC-77: admins create member invitations and send registration email" do
    assert_emails 1 do
      assert_difference "UsersRoleInvite.count", 1 do
        post_api "/api/users_role_invites", params: {
          email: "invitee@example.test",
          role_id: @member_role.id,
          organization_id: @organization.id
        }
      end
    end

    assert_response_ok
    assert_json_keys parsed_json, :id, :email, :status, :registration_url, :role
    assert_equal "invitee@example.test", parsed_json["email"]
    assert_equal "pending", parsed_json["status"]
    assert_match(%r{/auth/signup|/users/invitation/accept}, parsed_json["registration_url"])
    assert_equal "member", parsed_json.dig("role", "name")
  end

  # AC-3 AC-77: admins index only pending invitations from the current organization
  # Verifies: admins index only pending invitations from the current organization
  test "AC-3 AC-77: admins index only pending invitations from the current organization" do
    current_invite = UsersRoleInvite.create!(email: "current@example.test", organization: @organization, role: @member_role)
    other_org = create(:organization)
    UsersRoleInvite.create!(email: "other@example.test", organization: other_org, role: @member_role)

    get_api "/api/users_role_invites"

    assert_response_ok
    ids = parsed_json.fetch("results").map { |row| row.fetch("id") }
    assert_includes ids, current_invite.id
    assert_not_includes parsed_json.to_s, "other@example.test"
    parsed_json.fetch("results").each { |row| assert_equal "pending", row.fetch("status") }
  end

  # AC-4 AC-77: admins revoke pending invitations without exposing other organizations
  # Verifies: admins revoke pending invitations without exposing other organizations
  test "AC-4 AC-77: admins revoke pending invitations without exposing other organizations" do
    invite = UsersRoleInvite.create!(email: "revoke@example.test", organization: @organization, role: @member_role)

    assert_no_difference "UsersRoleInvite.count" do
      delete_api "/api/users_role_invites/#{invite.id}"
    end

    assert_response_ok
    assert_equal "revoked", parsed_json.fetch("status")
    assert_equal "revoke@example.test", invite.reload.email
  end

  # AC-2 AC-77: admins can resend a pending invitation email
  # Verifies: admins can resend a pending invitation email
  test "AC-2 AC-77: admins can resend a pending invitation email" do
    invite = UsersRoleInvite.create!(email: "resend@example.test", organization: @organization, role: @member_role)

    assert_emails 1 do
      post_api "/api/users_role_invites/#{invite.id}/resend", params: {}
    end

    assert_response_ok
    assert_equal "pending", parsed_json.fetch("status")
    assert_match(/resent/i, parsed_json.fetch("message"))
  end

  # AC-6 AC-77: members cannot invite users or see pending invitations
  # Verifies: members cannot invite users or see pending invitations
  test "AC-6 AC-77: members cannot invite users or see pending invitations" do
    member, organization = create_org_user(role_name: "member", organization: @organization)
    sign_in member

    post_api "/api/users_role_invites", params: { email: "blocked@example.test", role_id: @member_role.id, organization_id: organization.id }
    assert_response_forbidden

    get_api "/api/users_role_invites"
    assert_response_forbidden
  end
end
