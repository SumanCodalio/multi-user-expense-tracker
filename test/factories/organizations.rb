# frozen_string_literal: true

FactoryBot.define do
  factory :organization do
    sequence(:name) { |n| "Organization #{n}" }
  end

  factory :role do
    sequence(:name) { |n| "role_#{n}" }
  end

  factory :users_role do
    user
    organization
    role { association(:role, name: "member") }
  end
end
