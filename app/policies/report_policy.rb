# frozen_string_literal: true

class ReportPolicy
  attr_reader :user, :record

  def initialize(user, record)
    @user = user
    @record = record
  end

  def financial? = user.present? && (!team_report? || admin?)
  def export? = financial?
  def team? = admin?

  private
    def organization
      record.respond_to?(:organization) ? record.organization : user&.organizations&.first
    end

    def team_report?
      record.respond_to?(:scope) && record.scope == "team" || record.respond_to?(:user_filter) && record.user_filter == "all"
    end


    def admin?
      organization && user&.users_roles&.joins(:role)&.where(organization: organization, roles: { name: "admin" })&.exists?
    end
end
