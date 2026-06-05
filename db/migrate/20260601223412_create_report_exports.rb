# frozen_string_literal: true

class CreateReportExports < ActiveRecord::Migration[8.0]
  def change
    create_table :report_exports do |t|
      t.references :organization, null: false, foreign_key: true
      t.references :user, null: false, foreign_key: true
      t.string :report_type, null: false, default: "financial"
      t.string :format, null: false
      t.string :status, null: false, default: "pending"
      t.date :start_date, null: false
      t.date :end_date, null: false
      t.references :category, null: true, foreign_key: true
      t.references :target_user, null: true, foreign_key: { to_table: :users }
      t.string :file_url
      t.string :filename
      t.datetime :generated_at
      t.text :error_message

      t.timestamps
    end
  end
end
