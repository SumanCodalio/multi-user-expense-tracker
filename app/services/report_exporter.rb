# frozen_string_literal: true

require "csv"
require "prawn"

class ReportExporter
  Result = Struct.new(:format, :filename, :download_url, :file_contents, :text_preview, keyword_init: true)

  attr_reader :organization, :user, :format, :start_date, :end_date, :scope, :target_user_id, :category_id

  def initialize(organization:, user:, format:, start_date:, end_date:, scope: nil, target_user_id: nil, category_id: nil)
    @organization = organization
    @user = user
    @format = format
    @start_date = start_date.to_date
    @end_date = end_date.to_date
    @scope = scope
    @target_user_id = target_user_id
    @category_id = category_id
  end

  def generate
    fmt = format.to_s.downcase
    contents = fmt == "pdf" ? pdf_contents : csv_contents
    Result.new(format: fmt, filename: filename(fmt), download_url: "/downloads/#{filename(fmt)}", file_contents: contents, text_preview: text_preview)
  end

  def expenses
    rel = Expense.includes(:category, :user).where(organization: organization, date: start_date..end_date)
    rel = rel.where(user_id: target_user_id) if target_user_id.present?
    rel = rel.where(category_id: category_id) if category_id.present?
    rel
  end

  private
    def filename(fmt)
      "Expenses_#{start_date.iso8601}_#{end_date.iso8601}.#{fmt}"
    end

    def csv_contents
      CSV.generate(headers: true) do |csv|
        csv << %w[date amount category description merchant notes user]
        expenses.find_each do |expense|
          csv << [ expense.date, Kernel.format("%.2f", expense.amount.to_d), expense.category&.name, expense.description, expense.merchant, expense.notes, expense.user&.email ]
        end
      end
    end

    def pdf_contents
      Prawn::Document.new do |pdf|
        pdf.text text_preview
        pdf.move_down 10
        expenses.each do |expense|
          pdf.text "#{expense.date} #{expense.category&.name} #{Kernel.format('%.2f', expense.amount.to_d)} #{expense.description} #{expense.merchant} #{expense.notes}"
        end
      end.render
    end

    def text_preview
      total = expenses.sum(:amount)
      "Expenses Report #{start_date.iso8601} to #{end_date.iso8601}\nTotal: #{Kernel.format('%.2f', total.to_d)}\nCategory breakdown included."
    end
end
