# frozen_string_literal: true

class UsersRole < Rhino::UsersRole
  belongs_to :user
  belongs_to :organization
  belongs_to :role


  _destroy_callbacks.select { |callback| callback.kind == :before && callback.filter.respond_to?(:source_location) && callback.filter.source_location&.first&.include?("rhino_project_organizations") }.each do |callback|
    skip_callback :destroy, :before, callback.filter
  end

  validate :preserve_last_admin, if: :will_remove_admin_role?
  before_destroy :ensure_not_last_admin

  private
    def admin_role?
      role&.name == "admin"
    end

    def will_remove_admin_role?
      return false unless persisted?

      old_role_id = role_id_in_database
      old_role = Role.find_by(id: old_role_id)
      old_role&.name == "admin" && !admin_role?
    end

    def preserve_last_admin
      return if organization.blank?
      return if organization.users_roles.joins(:role).where(roles: { name: "admin" }).where.not(id: id).exists?

      errors.add(:base, "Cannot remove or demote the last administrator for this organization")
    end

    def ensure_not_last_admin
      return true unless admin_role?
      return true if organization.users_roles.joins(:role).where(roles: { name: "admin" }).where.not(id: id).exists?

      errors.add(:base, "Cannot delete the last administrator for this organization")
      throw :abort
    end
end
