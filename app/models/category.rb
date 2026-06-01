# frozen_string_literal: true

class Category < ApplicationRecord
  belongs_to :organization

  has_many :expenses, dependent: :destroy
  has_many :budgets, dependent: :destroy

  validates :name, presence: true

  rhino_owner :organization
  rhino_references [ :organization ]
end
