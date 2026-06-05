# frozen_string_literal: true

module Api
  class UsersRoleInvitesController < BaseController
    def index
      org = require_admin_org! or return
      invites = UsersRoleInvite.includes(:role).where(organization: org, status: "pending")
      render json: { results: invites.map { |invite| invite_json(invite) }, total: invites.count }
    end

    def create
      org = require_admin_org! or return
      invite = UsersRoleInvite.new(invite_params)
      invite.organization = org
      invite.invited_by = current_user if invite.respond_to?(:invited_by=)
      if invite.save
        UsersRoleInviteMailer.invitation(invite).deliver_later
        render json: invite_json(invite)
      else
        render_validation_errors(invite)
      end
    end

    def destroy
      invite = find_invite(require_admin_org!) or return
      invite.revoke!
      render json: invite_json(invite)
    end

    def resend
      invite = find_invite(require_admin_org!) or return
      UsersRoleInviteMailer.invitation(invite).deliver_later
      render json: invite_json(invite).merge(message: "Invitation resent")
    end

    private
      def invite_params
        params.permit(:email, :role_id, :organization_id)
      end

      def require_admin_org!
        org = require_organization! or return
        return org if admin?(org)

        render json: { error: "Forbidden" }, status: :forbidden
        nil
      end

      def find_invite(org)
        return nil unless org

        org.users_role_invites.find(params[:id])
      rescue ActiveRecord::RecordNotFound
        render json: { error: "Not found" }, status: :not_found
        nil
      end

      def invite_json(invite)
        { id: invite.id, email: invite.email, status: invite.status, registration_url: invite.registration_url, role: { id: invite.role_id, name: invite.role&.name }, organization_id: invite.organization_id }
      end
  end
end
