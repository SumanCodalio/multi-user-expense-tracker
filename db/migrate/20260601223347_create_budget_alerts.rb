# frozen_string_literal: true

class CreateBudgetAlerts < ActiveRecord::Migration[8.0]
  def change
    create_table :budget_alerts do |t|
      t.references :organization, null: false, foreign_key: true
      t.references :budget, null: false, foreign_key: true
      t.integer :threshold_percent, null: false
      t.decimal :spending_amount, precision: 12, scale: 2, null: false
      t.decimal :budget_amount, precision: 12, scale: 2, null: false
      t.decimal :amount_over, precision: 12, scale: 2
      t.text :message, null: false
      t.string :delivery_channel, null: false, default: "in_app"
      t.string :status, null: false, default: "pending"
      t.datetime :triggered_at, null: false
      t.datetime :delivered_at

      t.timestamps
    end
  end
end
