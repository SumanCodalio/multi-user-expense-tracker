# frozen_string_literal: true

module Api
  class BaseController < ActionController::API
    include ActionController::Cookies
    include DeviseTokenAuth::Concerns::SetUserByToken

    before_action :authenticate_user!

    private
      def current_organization
        @current_organization ||= begin
          requested_id = params[:organization_id].presence
          scope = current_user.organizations
          requested_id ? scope.find_by(id: requested_id) : scope.first
        end
      end

      def require_organization!
        return current_organization if current_organization.present?

        render json: { error: "Forbidden" }, status: :forbidden
        nil
      end

      def admin?(organization = current_organization)
        return false unless organization

        current_user.users_roles.joins(:role).where(organization: organization, roles: { name: "admin" }).exists?
      end

      def member_of?(organization)
        organization.present? && current_user.organizations.exists?(organization.id)
      end

      def render_validation_errors(record)
        render json: { errors: record.errors.to_hash, message: record.errors.full_messages.to_sentence }, status: :unprocessable_entity
      end
  end
end
