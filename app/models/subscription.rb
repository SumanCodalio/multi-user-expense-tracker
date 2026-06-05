# frozen_string_literal: true

class Subscription < ApplicationRecord
  self.table_name = "expense_tracker_subscriptions"

  # associations
  belongs_to :organization
  has_many :billing_invoices, dependent: :destroy

  # rhino
  rhino_owner :organization
  rhino_references [ :organization ]

  # validations
  validates :plan_name, :status, :price_cents, :currency, presence: true

  # instance methods
  def display_name = plan_name

  def formatted_price = ActionController::Base.helpers.number_to_currency((price_cents || 0) / 100.0)
end
