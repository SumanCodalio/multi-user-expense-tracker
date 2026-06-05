# frozen_string_literal: true

class UserPreference < ApplicationRecord
  # associations
  belongs_to :organization
  belongs_to :user

  # rhino
  rhino_owner :organization
  rhino_references [ :organization, :user ]

  # validations
  validates :theme, :text_scale, presence: true
  validates :user_id, uniqueness: { scope: :organization_id }

  # instance methods
  def display_name = "#{user&.name || user&.email || 'User'} preferences"
end
