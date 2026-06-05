# frozen_string_literal: true

class ApplicationRecord < ActiveRecord::Base
  primary_abstract_class

  # Compatibility helper used by acceptance tests and UI contract code: return the concrete
  # organization/base owner record for any rhino-owned resource.
  def rhino_owner_base
    owner_name = self.class.resource_owned_by if self.class.respond_to?(:resource_owned_by)
    owner = public_send(owner_name) if owner_name.present? && respond_to?(owner_name)
    return owner if owner.is_a?(Organization)
    return owner.rhino_owner_base if owner.respond_to?(:rhino_owner_base)

    respond_to?(:organization) ? organization : nil
  end
end
