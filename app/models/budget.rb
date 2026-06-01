# frozen_string_literal: true

class Budget < ApplicationRecord
  belongs_to :organization
  belongs_to :category

  validates :amount, presence: true, numericality: { greater_than: 0 }
  validates :period, presence: true, inclusion: { in: %w[weekly monthly yearly] }

  rhino_owner :organization
  rhino_references [ :organization, :category ]
end
