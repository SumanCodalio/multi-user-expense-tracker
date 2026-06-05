# frozen_string_literal: true

class Category < ApplicationRecord
  # associations
  belongs_to :organization
  has_many :expenses, dependent: :restrict_with_error
  has_many :budgets, dependent: :destroy

  # rhino
  rhino_owner :organization
  rhino_references [ :organization ]
  rhino_search %i[name]

  # validations
  validates :name, presence: true
  validates :name, uniqueness: { scope: :organization_id, case_sensitive: false }

  # instance methods
  def display_name = name

  def expense_count = expenses.count

  def budget_count = budgets.count
end
