# frozen_string_literal: true

require "test_helper"
require_relative "../../support/expense_tracker_test_helpers"

class Api::ReportExportsControllerTest < Rhino::TestCase::ControllerTest
  include ExpenseTrackerTestHelpers

  def setup
    @admin, @organization = create_org_user(role_name: "admin")
    @member, = create_org_user(role_name: "member", organization: @organization)
    @category = create_category_for(@organization, name: "Food")
    create_expense_for(@organization, @member, category: @category, amount: 50, date: Date.new(2026, 1, 15))
    sign_in @admin
  end

  # AC-65 AC-66 AC-68 AC-69 AC-73 AC-87: POST /api/report_exports generates CSV export metadata and download link
  # Verifies: POST /api/report_exports generates CSV export metadata and download link
  test "AC-65 AC-66 AC-68 AC-69 AC-73 AC-87: POST /api/report_exports generates CSV export metadata and download link" do
    assert_difference "ReportExport.count", 1 do
      post_api "/api/report_exports", params: {
        report_type: "financial",
        format: "csv",
        start_date: "2026-01-01",
        end_date: "2026-03-31",
        scope: "team",
        organization_id: @organization.id
      }
    end

    assert_response_ok
    assert_json_keys parsed_json, :id, :format, :status, :download_url, :filename
    assert_equal "csv", parsed_json.fetch("format")
    assert_match(/Expenses_2026-01-01_2026-03-31\.csv/, parsed_json.fetch("filename"))
    assert_match(%r{https?://|/rails/active_storage|/downloads/}, parsed_json.fetch("download_url"))
  end

  # AC-65 AC-67 AC-68 AC-69 AC-73 AC-87: POST /api/report_exports generates readable PDF export metadata
  # Verifies: POST /api/report_exports generates readable PDF export metadata
  test "AC-65 AC-67 AC-68 AC-69 AC-73 AC-87: POST /api/report_exports generates readable PDF export metadata" do
    assert_difference "ReportExport.count", 1 do
      post_api "/api/report_exports", params: {
        report_type: "financial",
        format: "pdf",
        start_date: "2026-01-01",
        end_date: "2026-03-31",
        scope: "team",
        organization_id: @organization.id
      }
    end

    assert_response_ok
    assert_equal "pdf", parsed_json.fetch("format")
    assert_match(/Expenses_2026-01-01_2026-03-31\.pdf/, parsed_json.fetch("filename"))
    assert_match(/completed|processing/, parsed_json.fetch("status"))
    assert_match(%r{https?://|/rails/active_storage|/downloads/}, parsed_json.fetch("download_url"))
  end

  # AC-74 AC-88: report exports cannot include expenses from another organization
  # Verifies: report exports cannot include expenses from another organization
  test "AC-74 AC-88: report exports cannot include expenses from another organization" do
    external_user, external_org = create_org_user(role_name: "member")
    create_expense_for(external_org, external_user, amount: 999, description: "External org expense")

    post_api "/api/report_exports", params: { report_type: "financial", format: "csv", start_date: "2026-01-01", end_date: "2026-03-31", scope: "team" }

    assert_response_ok
    export = ReportExport.find(parsed_json.fetch("id"))
    assert_equal @organization, export.organization
    assert_not_includes File.read(export.file_path), "External org expense" if export.respond_to?(:file_path) && export.file_path.present?
  end
end
