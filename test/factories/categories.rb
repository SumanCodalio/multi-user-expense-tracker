# frozen_string_literal: true

FactoryBot.define do
  factory :category do
    sequence(:name) { |n| "Category #{n}" }
    is_default { false }
    organization

    trait :default do
      is_default { true }
      name { "Food" }
    end
  end
end
