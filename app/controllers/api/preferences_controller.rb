# frozen_string_literal: true

module Api
  class PreferencesController < BaseController
    include ExpenseResponseContract

    def organization_show
      org = require_organization! or return
      pref = OrganizationPreference.find_or_create_by!(organization: org)
      render json: organization_preference_json(pref)
    end

    def organization_update
      org = require_organization! or return
      pref = OrganizationPreference.find_or_create_by!(organization: org)
      if pref.update(params.permit(:currency, :timezone, :date_format, :email_notifications, :monthly_records_limit, :active_users_limit))
        render json: organization_preference_json(pref)
      else
        render_validation_errors(pref)
      end
    end

    def user_show
      org = require_organization! or return
      pref = UserPreference.find_or_create_by!(organization: org, user: current_user)
      render json: user_preference_json(pref)
    end

    def user_update
      org = require_organization! or return
      pref = UserPreference.find_or_create_by!(organization: org, user: current_user)
      if pref.update(params.permit(:theme, :email_notifications, :weekly_summary, :budget_alerts_enabled, :high_contrast, :text_scale, :reduced_motion))
        render json: user_preference_json(pref)
      else
        render_validation_errors(pref)
      end
    end

    private
      def organization_preference_json(pref)
        pref.as_json(only: %i[id organization_id currency timezone date_format email_notifications monthly_records_limit active_users_limit created_at updated_at])
      end

      def user_preference_json(pref)
        pref.as_json(only: %i[id organization_id user_id theme email_notifications weekly_summary budget_alerts_enabled high_contrast text_scale reduced_motion created_at updated_at])
      end
  end
end
