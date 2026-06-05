# frozen_string_literal: true

class ExpensePolicy
  attr_reader :user, :record

  def initialize(user, record)
    @user = user
    @record = record
  end

  def index? = user.present?
  def show? = admin? || own_record?
  def create? = user.present? && member_of_org?(organization)
  def update? = show?
  def destroy? = show?

  def permitted_records_for_view_any(records = Expense.all)
    admin? ? records.where(organization: organization) : records.where(organization: organization, user: user)
  end


  class Scope
    attr_reader :user, :scope

    def initialize(user, scope)
      @user = user
      @scope = scope
    end

    def resolve
      organization = user&.organizations&.first
      return scope.none unless user && organization

      if user.users_roles.joins(:role).where(organization: organization, roles: { name: "admin" }).exists?
        scope.where(organization: organization)
      else
        scope.where(organization: organization, user: user)
      end
    end
  end

  private
    def organization
      record.is_a?(Class) ? user&.organizations&.first : record.organization
    end

    def admin?
      return false unless user && organization

      user.users_roles.joins(:role).where(organization: organization, roles: { name: "admin" }).exists?
    end

    def own_record?
      user && record.respond_to?(:user_id) && record.user_id == user.id && member_of_org?(organization)
    end

    def member_of_org?(org)
      org && user&.organizations&.exists?(org.id)
    end
end
