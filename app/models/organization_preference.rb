# frozen_string_literal: true

class OrganizationPreference < ApplicationRecord
  # associations
  belongs_to :organization

  # rhino
  rhino_owner :organization
  rhino_references [ :organization ]

  # validations
  validates :currency, :timezone, :date_format, presence: true

  # instance methods
  def display_name = "#{organization&.name || 'Organization'} preferences"
end
