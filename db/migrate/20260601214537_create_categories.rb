class CreateCategories < ActiveRecord::Migration[7.2]
  def change
    create_table :categories do |t|
      t.string :name, null: false
      t.boolean :is_default, default: false
      t.references :organization, null: false, foreign_key: true

      t.timestamps
    end
  end
end
