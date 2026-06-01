# frozen_string_literal: true

class Expense < ApplicationRecord
  belongs_to :organization
  belongs_to :category
  belongs_to :user

  validates :amount, presence: true, numericality: { greater_than: 0 }
  validates :date, presence: true
  validates :description, presence: true

  rhino_owner :organization
  rhino_references [ :organization, :category, :user ]
end
