# frozen_string_literal: true

FactoryBot.define do
  factory :expense do
    amount { 42.5 }
    date { Date.new(2026, 6, 1) }
    description { "Team lunch" }
    merchant { "Cafe Rhino" }
    notes { "Client meeting" }
    user
    category
    organization { category.organization }
  end
end
