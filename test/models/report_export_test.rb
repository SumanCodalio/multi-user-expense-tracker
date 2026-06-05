# frozen_string_literal: true

require "test_helper"

class ReportExportTest < ActiveSupport::TestCase
  # AC-65 AC-68 AC-69 AC-87: report exports track format file URL logical filename and metadata
  # Verifies: report exports track format file URL logical filename and metadata
  test "AC-65 AC-68 AC-69 AC-87: report exports track format file URL logical filename and metadata" do
    export = build(:report_export,
                   report_type: "financial",
                   format: "csv",
                   start_date: Date.new(2026, 1, 1),
                   end_date: Date.new(2026, 3, 31),
                   filename: "Expenses_2026-01-01_2026-03-31.csv",
                   file_url: "/downloads/Expenses_2026-01-01_2026-03-31.csv")

    assert export.valid?, export.errors.full_messages.to_sentence
    assert_equal "financial", export.report_type
    assert_equal "csv", export.format
    assert_equal "completed", export.status
    assert_equal "Expenses_2026-01-01_2026-03-31.csv", export.filename
    assert_match(%r{/downloads/}, export.file_url)
    assert_equal export.organization, export.rhino_owner_base
  end
end
