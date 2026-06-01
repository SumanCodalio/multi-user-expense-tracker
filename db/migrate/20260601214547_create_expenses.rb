class CreateExpenses < ActiveRecord::Migration[7.2]
  def change
    create_table :expenses do |t|
      t.float :amount, null: false
      t.date :date, null: false
      t.string :description, null: false
      t.string :merchant
      t.text :notes
      t.references :category, null: false, foreign_key: true
      t.references :user, null: false, foreign_key: true
      t.references :organization, null: false, foreign_key: true

      t.timestamps
    end
  end
end
