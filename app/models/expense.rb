# frozen_string_literal: true

class Expense < ApplicationRecord
  # associations
  belongs_to :organization
  belongs_to :category
  belongs_to :user
  has_one_attached :receipt

  # rhino
  rhino_owner :organization
  rhino_references [ :organization, :category, :user, :receipt_attachment ]
  rhino_search %i[description merchant notes], { category: %i[name], user: %i[name email] }

  # validations
  validates :amount, presence: true, numericality: { greater_than: 0 }
  validates :date, presence: true
  validates :description, presence: true
  validates :category, presence: true
  validates :user, presence: true
  validates :organization, presence: true
  validate :category_belongs_to_organization
  validate :user_belongs_to_organization

  # instance methods
  def display_name = description

  def amount_cents = (BigDecimal(amount.to_s) * 100).round.to_i

  def formatted_amount = ActionController::Base.helpers.number_to_currency(amount || 0)

  def receipt_link
    return receipt_url if receipt_url.present?
    return Rails.application.routes.url_helpers.rails_blob_url(receipt, only_path: true) if receipt.attached?

    nil
  end

  private
    def category_belongs_to_organization
      return if category.blank? || organization.blank? || category.organization_id == organization_id

      errors.add(:category, "must belong to the organization")
    end

    def user_belongs_to_organization
      return if user.blank? || organization.blank? || user.organizations.exists?(organization.id)

      errors.add(:user, "must belong to the organization")
    end
end
