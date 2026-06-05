# frozen_string_literal: true

module Api
  class UsersRolesController < BaseController
    def index
      org = require_organization! or return
      return forbidden unless admin?(org)

      roles = UsersRole.includes(:role, :user).where(organization: org)
      render json: { results: roles.map { |users_role| users_role_json(users_role) }, total: roles.count }
    end

    def update
      users_role = find_users_role or return
      return forbidden unless admin?(users_role.organization)

      if users_role.update(params.permit(:role_id))
        render json: users_role_json(users_role)
      else
        render_validation_errors(users_role)
      end
    end

    def destroy
      users_role = find_users_role or return
      return forbidden unless admin?(users_role.organization)

      if last_admin_assignment?(users_role)
        render json: { errors: { base: ["Cannot delete the last administrator for this organization"] }, message: "Cannot delete the last administrator for this organization" }, status: :unprocessable_entity
      elsif users_role.destroy
        render json: users_role_json(users_role).merge(message: "Users role deleted successfully")
      else
        render_validation_errors(users_role)
      end
    end

    private
      def find_users_role
        UsersRole.includes(:role, :user, :organization).find(params[:id])
      rescue ActiveRecord::RecordNotFound
        render json: { error: "Not found" }, status: :not_found
        nil
      end

      def users_role_json(users_role)
        { id: users_role.id, user: { id: users_role.user_id, email: users_role.user&.email, name: users_role.user&.name }, role: { id: users_role.role_id, name: users_role.role&.name }, organization_id: users_role.organization_id }
      end

      def last_admin_assignment?(users_role)
        users_role.role&.name == "admin" && !users_role.organization.users_roles.joins(:role).where(roles: { name: "admin" }).where.not(id: users_role.id).exists?
      end

      def forbidden
        render json: { error: "Forbidden" }, status: :forbidden
      end
  end
end
