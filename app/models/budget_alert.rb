# frozen_string_literal: true

class BudgetAlert < ApplicationRecord
  # associations
  belongs_to :organization
  belongs_to :budget

  # rhino
  rhino_owner :organization
  rhino_references [ :organization, :budget ]

  # validations
  validates :threshold_percent, :spending_amount, :budget_amount, :message, :delivery_channel, :status, :triggered_at, presence: true

  # instance methods
  def display_name = message.to_s.truncate(80)
end
