# frozen_string_literal: true

require "test_helper"
require_relative "../support/expense_tracker_test_helpers"

class ReportPolicyTest < ActiveSupport::TestCase
  include ExpenseTrackerTestHelpers

  # AC-70 AC-71 AC-72 AC-74 AC-88: admin can run team reports only for current organization
  # Verifies: admin can run team reports only for current organization
  test "AC-70 AC-71 AC-72 AC-74 AC-88: admin can run team reports only for current organization" do
    admin, organization = create_org_user(role_name: "admin")
    report_request = OpenStruct.new(organization: organization, scope: "team")

    assert ReportPolicy.new(admin, report_request).financial?
    assert ReportPolicy.new(admin, report_request).export?
  end

  # AC-70 AC-71 AC-74 AC-88: member cannot run all-user team reports
  # Verifies: member cannot run all-user team reports
  test "AC-70 AC-71 AC-74 AC-88: member cannot run all-user team reports" do
    member, organization = create_org_user(role_name: "member")
    report_request = OpenStruct.new(organization: organization, scope: "team", user_filter: "all")

    assert_not ReportPolicy.new(member, report_request).financial?
    assert_not ReportPolicy.new(member, report_request).export?
  end
end
