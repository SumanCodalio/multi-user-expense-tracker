# frozen_string_literal: true

class CreateOrganizationPreferences < ActiveRecord::Migration[8.0]
  def change
    create_table :organization_preferences do |t|
      t.references :organization, null: false, foreign_key: true
      t.string :currency, null: false, default: "USD"
      t.string :timezone, null: false, default: "America/New_York"
      t.string :date_format, null: false, default: "YYYY-MM-DD"
      t.boolean :email_notifications, null: false, default: true
      t.integer :monthly_records_limit, default: 10_000
      t.integer :active_users_limit, default: 25

      t.timestamps
    end
  end
end
