# frozen_string_literal: true

class CreateUserPreferences < ActiveRecord::Migration[8.0]
  def change
    create_table :user_preferences do |t|
      t.references :organization, null: false, foreign_key: true
      t.references :user, null: false, foreign_key: true
      t.string :theme, null: false, default: "system"
      t.boolean :email_notifications, null: false, default: true
      t.boolean :weekly_summary, null: false, default: true
      t.boolean :budget_alerts_enabled, null: false, default: true
      t.boolean :high_contrast, null: false, default: false
      t.string :text_scale, null: false, default: "normal"
      t.boolean :reduced_motion, null: false, default: false

      t.timestamps
    end
    add_index :user_preferences, %i[organization_id user_id], unique: true, name: "index_user_preferences_on_org_and_user"
  end
end
