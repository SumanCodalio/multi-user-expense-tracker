# frozen_string_literal: true

FactoryBot.define do
  factory :category do
    name { "MyString" }
    is_default { false }
    organization { nil }
  end
end
