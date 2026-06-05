# frozen_string_literal: true

module Api
  class ReportExportsController < BaseController
    def create
      org = require_organization! or return
      if params[:scope] == "team" && !admin?(org)
        return render json: { error: "Forbidden" }, status: :forbidden
      end

      exporter = ReportExporter.new(organization: org, user: current_user, format: params[:format], start_date: params[:start_date], end_date: params[:end_date], scope: params[:scope], target_user_id: params[:target_user_id] || params[:user_id], category_id: params[:category_id])
      result = exporter.generate
      export = ReportExport.create!(organization: org, user: current_user, report_type: params[:report_type].presence || "financial", format: result.format, status: "completed", start_date: params[:start_date], end_date: params[:end_date], category_id: params[:category_id], target_user_id: params[:target_user_id] || params[:user_id], file_url: result.download_url, filename: result.filename, generated_at: Time.current)
      render json: { id: export.id, format: export.format, status: export.status, download_url: export.file_url, filename: export.filename }
    rescue ActiveRecord::RecordInvalid => e
      render json: { errors: e.record.errors.to_hash, message: e.record.errors.full_messages.to_sentence }, status: :unprocessable_entity
    end
  end
end
