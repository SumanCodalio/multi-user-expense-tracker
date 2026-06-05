# frozen_string_literal: true

FactoryBot.define do
  factory :budget do
    amount { 500.0 }
    period { "monthly" }
    alert_threshold { 80 }
    category
    organization { category.organization }
  end
end
