# frozen_string_literal: true

FactoryBot.define do
  factory :budget do
    amount { 1.5 }
    period { "MyString" }
    alert_threshold { 1 }
    category { nil }
    organization { nil }
  end
end
