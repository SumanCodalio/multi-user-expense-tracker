# frozen_string_literal: true

class UsersRoleInvitePolicy
  attr_reader :user, :record

  def initialize(user, record)
    @user = user
    @record = record
  end

  def index? = admin?
  def show? = admin?
  def create? = admin?
  def update? = admin?
  def destroy? = admin?
  def resend? = admin?


  class Scope
    attr_reader :user, :scope

    def initialize(user, scope)
      @user = user
      @scope = scope
    end

    def resolve
      organization = user&.organizations&.first
      return scope.none unless organization && user.users_roles.joins(:role).where(organization: organization, roles: { name: "admin" }).exists?

      scope.where(organization: organization)
    end
  end

  private
    def organization
      record.respond_to?(:organization) ? record.organization : user&.organizations&.first
    end

    def admin?
      organization && user&.users_roles&.joins(:role)&.where(organization: organization, roles: { name: "admin" })&.exists?
    end
end
