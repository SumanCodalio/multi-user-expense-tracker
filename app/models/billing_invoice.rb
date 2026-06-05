# frozen_string_literal: true

class BillingInvoice < ApplicationRecord
  # associations
  belongs_to :organization
  belongs_to :subscription

  # rhino
  rhino_owner :organization
  rhino_references [ :organization, :subscription ]

  # validations
  validates :invoice_number, :invoice_date, :amount_cents, :currency, :status, presence: true

  # instance methods
  def display_name = invoice_number

  def formatted_amount = ActionController::Base.helpers.number_to_currency((amount_cents || 0) / 100.0)
end
