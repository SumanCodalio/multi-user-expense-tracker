# frozen_string_literal: true

class ReportExport < ApplicationRecord
  # associations
  belongs_to :organization
  belongs_to :user
  belongs_to :category, optional: true
  belongs_to :target_user, class_name: "User", optional: true

  # rhino
  rhino_owner :organization
  rhino_references [ :organization, :user, :category, :target_user ]

  # validations
  validates :report_type, :format, :status, :start_date, :end_date, presence: true
  validates :format, inclusion: { in: %w[csv pdf] }

  # instance methods
  def display_name = filename.presence || "#{report_type} #{format} export"

  def download_url = self[:file_url]
end
