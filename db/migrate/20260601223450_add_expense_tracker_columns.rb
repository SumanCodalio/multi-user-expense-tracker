# frozen_string_literal: true

class AddExpenseTrackerColumns < ActiveRecord::Migration[8.0]
  def change
    add_column :categories, :color, :string unless column_exists?(:categories, :color)
    add_column :categories, :icon, :string unless column_exists?(:categories, :icon)
    add_column :categories, :sort_order, :integer unless column_exists?(:categories, :sort_order)
    add_column :categories, :archived_at, :datetime unless column_exists?(:categories, :archived_at)

    add_column :expenses, :status, :string, null: false, default: "pending" unless column_exists?(:expenses, :status)
    add_column :expenses, :receipt_url, :string unless column_exists?(:expenses, :receipt_url)

    add_column :budgets, :starts_on, :date unless column_exists?(:budgets, :starts_on)
    add_column :budgets, :ends_on, :date unless column_exists?(:budgets, :ends_on)
    add_column :budgets, :alert_enabled, :boolean, null: false, default: false unless column_exists?(:budgets, :alert_enabled)
    add_column :budgets, :notification_channel, :string, null: false, default: "in_app" unless column_exists?(:budgets, :notification_channel)

    add_column :users_role_invites, :status, :string, null: false, default: "pending" unless column_exists?(:users_role_invites, :status)
    add_column :users_role_invites, :token, :string unless column_exists?(:users_role_invites, :token)
    add_reference :users_role_invites, :invited_by, null: true, foreign_key: { to_table: :users } unless column_exists?(:users_role_invites, :invited_by_id)
  end
end
