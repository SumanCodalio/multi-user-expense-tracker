# frozen_string_literal: true

class Budget < ApplicationRecord
  # associations
  belongs_to :organization
  belongs_to :category
  has_many :budget_alerts, dependent: :destroy

  # rhino
  rhino_owner :organization
  rhino_references [ :organization, :category ]
  rhino_search %i[period], { category: %i[name] }

  # validations
  validates :amount, presence: true, numericality: { greater_than: 0 }
  validates :period, presence: true, inclusion: { in: %w[weekly monthly yearly custom] }
  validates :category, presence: true
  validate :category_belongs_to_organization

  # instance methods
  def display_name = "#{category&.name || 'Category'} #{period} budget"

  def current_spend
    scope = Expense.where(organization_id: organization_id, category_id: category_id)
    scope = scope.where(date: starts_on..) if starts_on.present?
    scope = scope.where(date: ..ends_on) if ends_on.present?
    scope.sum(:amount) || 0
  end

  def remaining_amount = BigDecimal(amount.to_s) - BigDecimal(current_spend.to_s)

  def percent_used
    return 0.0 if amount.to_f.zero?

    ((BigDecimal(current_spend.to_s) / BigDecimal(amount.to_s)) * 100).round(2).to_f
  end

  def status_label
    return "exceeded" if percent_used >= 100
    return "near_limit" if percent_used >= (alert_threshold || 80).to_f

    "on_track"
  end

  def formatted_amount = ActionController::Base.helpers.number_to_currency(amount || 0)

  private
    def category_belongs_to_organization
      return if category.blank? || organization.blank? || category.organization_id == organization_id

      errors.add(:category, "must belong to the organization")
    end
end
