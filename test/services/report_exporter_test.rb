# frozen_string_literal: true

require "test_helper"
require "csv"
require_relative "../support/expense_tracker_test_helpers"

class ReportExporterTest < ActiveSupport::TestCase
  include ExpenseTrackerTestHelpers

  # AC-65 AC-66 AC-69 AC-87: CSV export includes structured expense data and logical filename
  # Verifies: CSV export includes structured expense data and logical filename
  test "AC-65 AC-66 AC-69 AC-87: CSV export includes structured expense data and logical filename" do
    user, organization = create_org_user(role_name: "member")
    category = create_category_for(organization, name: "Food")
    create_expense_for(organization, user, category: category, amount: 12.34, date: Date.new(2026, 1, 15), merchant: "Cafe", notes: "Breakfast")

    export = ReportExporter.new(organization: organization, user: user, format: "csv", start_date: Date.new(2026, 1, 1), end_date: Date.new(2026, 3, 31)).generate

    assert_equal "csv", export.format
    assert_equal "Expenses_2026-01-01_2026-03-31.csv", export.filename
    assert_match(%r{/rails/active_storage|/downloads|https?://}, export.download_url)
    csv = CSV.parse(export.file_contents, headers: true)
    assert_equal %w[date amount category description merchant notes user], csv.headers
    assert_equal "Cafe", csv.first["merchant"]
  end

  # AC-65 AC-67 AC-69 AC-87: PDF export preserves report readability and logical filename
  # Verifies: PDF export preserves report readability and logical filename
  test "AC-65 AC-67 AC-69 AC-87: PDF export preserves report readability and logical filename" do
    user, organization = create_org_user(role_name: "member")
    category = create_category_for(organization, name: "Food")
    create_expense_for(organization, user, category: category, amount: 12.34)

    export = ReportExporter.new(organization: organization, user: user, format: "pdf", start_date: Date.new(2026, 1, 1), end_date: Date.new(2026, 3, 31)).generate

    assert_equal "pdf", export.format
    assert_equal "Expenses_2026-01-01_2026-03-31.pdf", export.filename
    assert_match(/PDF|%PDF/, export.file_contents)
    assert_match(/Expenses|Total|Category/i, export.text_preview)
  end
end
