# frozen_string_literal: true

class CreateSubscriptions < ActiveRecord::Migration[8.0]
  def change
    create_table :expense_tracker_subscriptions do |t|
      t.references :organization, null: false, foreign_key: true
      t.string :plan_name, null: false, default: "Team"
      t.string :status, null: false, default: "active"
      t.integer :price_cents, null: false, default: 2900
      t.string :currency, null: false, default: "USD"
      t.integer :active_users_limit, null: false, default: 25
      t.integer :monthly_records_limit, null: false, default: 10_000
      t.date :current_period_start
      t.date :current_period_end
      t.string :external_customer_id
      t.string :external_subscription_id

      t.timestamps
    end
  end
end
