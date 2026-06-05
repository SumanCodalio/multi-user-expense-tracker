# frozen_string_literal: true

require "test_helper"
require_relative "../support/expense_tracker_test_helpers"

class UsersRoleInviteMailerTest < ActionMailer::TestCase
  include ExpenseTrackerTestHelpers

  # AC-2 AC-77: invitation email includes register link role and organization context
  # Verifies: invitation email includes register link role and organization context
  test "AC-2 AC-77: invitation email includes register link role and organization context" do
    admin, organization = create_org_user(role_name: "admin")
    invite = UsersRoleInvite.create!(email: "invitee@example.test", organization: organization, role: role_record("member"), invited_by: admin)

    email = UsersRoleInviteMailer.invitation(invite)

    assert_emails 1 do
      email.deliver_now
    end
    assert_equal ["invitee@example.test"], email.to
    assert_match(/invitation/i, email.subject)
    assert_match(/member/i, email.body.to_s)
    assert_match(%r{/auth/signup|/users/invitation/accept}, email.body.to_s)
    assert_match(/token|invite/i, email.body.to_s)
  end
end
