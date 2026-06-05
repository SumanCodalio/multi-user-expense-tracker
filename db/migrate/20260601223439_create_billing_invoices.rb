# frozen_string_literal: true

class CreateBillingInvoices < ActiveRecord::Migration[8.0]
  def change
    create_table :billing_invoices do |t|
      t.references :organization, null: false, foreign_key: true
      t.references :subscription, null: false, foreign_key: { to_table: :expense_tracker_subscriptions }
      t.string :invoice_number, null: false
      t.date :invoice_date, null: false
      t.integer :amount_cents, null: false
      t.string :currency, null: false, default: "USD"
      t.string :status, null: false, default: "paid"
      t.string :download_url
      t.string :external_invoice_id

      t.timestamps
    end
  end
end
