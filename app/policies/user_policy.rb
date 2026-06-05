# frozen_string_literal: true

class UserPolicy < Rhino::UserPolicy
  def update?
    authorize_action(auth_owner && record.id == auth_owner.id)
  end
end
