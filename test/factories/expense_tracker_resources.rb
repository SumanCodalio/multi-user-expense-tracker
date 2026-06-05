# frozen_string_literal: true

FactoryBot.define do
  factory :budget_alert do
    budget
    organization { budget.organization }
    threshold_percent { 80 }
    spending_amount { 425.0 }
    budget_amount { 500.0 }
    amount_over { 0.0 }
    message { "Food budget has reached 85% ($425.00 of $500.00)." }
    delivery_channel { "email" }
    status { "pending" }
    triggered_at { Time.current }
  end

  factory :report_export do
    user
    organization
    report_type { "financial" }
    format { "csv" }
    status { "completed" }
    start_date { Date.new(2026, 1, 1) }
    end_date { Date.new(2026, 3, 31) }
    filename { "Expenses_2026-01-01_2026-03-31.csv" }
    file_url { "/rails/active_storage/blobs/expenses.csv" }
    generated_at { Time.current }
  end

  factory :organization_preference do
    organization
    currency { "USD" }
    timezone { "America/New_York" }
    date_format { "YYYY-MM-DD" }
    email_notifications { true }
    monthly_records_limit { 10_000 }
    active_users_limit { 25 }
  end

  factory :user_preference do
    organization
    user
    theme { "system" }
    email_notifications { true }
    weekly_summary { true }
    budget_alerts_enabled { true }
    high_contrast { false }
    text_scale { "normal" }
    reduced_motion { false }
  end

  factory :expense_tracker_subscription, class: "Subscription" do
    organization
    plan_name { "Team" }
    status { "active" }
    price_cents { 2900 }
    currency { "USD" }
    active_users_limit { 25 }
    monthly_records_limit { 10_000 }
    current_period_start { Date.new(2026, 6, 1) }
    current_period_end { Date.new(2026, 6, 30) }
  end

  factory :billing_invoice do
    organization
    subscription { association(:expense_tracker_subscription, organization: organization) }
    invoice_number { "INV-2026-0001" }
    invoice_date { Date.new(2026, 6, 1) }
    amount_cents { 2900 }
    currency { "USD" }
    status { "paid" }
    download_url { "https://example.test/invoices/INV-2026-0001.pdf" }
    external_invoice_id { "in_test_123" }
  end
end
