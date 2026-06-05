# frozen_string_literal: true

class UsersRoleInvite < Rhino::UsersRoleInvite
  belongs_to :organization
  belongs_to :role
  belongs_to :invited_by, class_name: "User", optional: true


  _create_callbacks.select { |callback| callback.kind == :after && callback.filter.respond_to?(:source_location) && callback.filter.source_location&.first&.include?("rhino_project_organizations") }.each do |callback|
    skip_callback :create, :after, callback.filter
  end

  before_validation :ensure_token
  before_validation :ensure_status

  validates :email, presence: true
  validates :status, presence: true, inclusion: { in: %w[pending revoked accepted] }

  def registration_url
    "/auth/signup?invite_token=#{token}"
  end

  def revoke!
    update!(status: "revoked")
  end

  private
    def ensure_token
      self.token ||= SecureRandom.urlsafe_base64(24)
    end

    def ensure_status
      self.status ||= "pending"
    end
end
