# frozen_string_literal: true

FactoryBot.define do
  factory :expense do
    amount { 1.5 }
    date { "2026-06-01" }
    description { "MyString" }
    merchant { "MyString" }
    notes { "MyText" }
    category { nil }
    user { nil }
    organization { nil }
  end
end
