# frozen_string_literal: true

class Organization < Rhino::Organization
  has_many :users_roles, dependent: :destroy
  has_many :users, through: :users_roles
  has_many :users_role_invites, dependent: :destroy
  has_many :categories, dependent: :destroy
  has_many :expenses, dependent: :destroy
  has_many :budgets, dependent: :destroy
  has_many :budget_alerts, dependent: :destroy
  has_many :report_exports, dependent: :destroy
  has_one :organization_preference, dependent: :destroy
  has_many :user_preferences, dependent: :destroy
  has_many :subscriptions, dependent: :destroy
  has_many :billing_invoices, dependent: :destroy

  rhino_references [ { users_roles: [ :role ] } ]
end
