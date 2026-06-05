# frozen_string_literal: true

require_relative "users"

organization = Organization.find_or_create_by!(name: "Rhino")
admin_role = Role.find_or_create_by!(name: "admin")
member_role = Role.find_or_create_by!(name: "member")

admin_user = User.find_or_initialize_by(email: "admin@example.com")
admin_user.name ||= "Admin User"
admin_user.password = "Password1!" if admin_user.new_record?
admin_user.password_confirmation = "Password1!" if admin_user.new_record?
admin_user.confirmed_at ||= Time.current if admin_user.respond_to?(:confirmed_at)
admin_user.approved = true if admin_user.respond_to?(:approved=)
admin_user.save!

member_user = User.find_or_initialize_by(email: "member@example.com")
member_user.name ||= "Member User"
member_user.password = "Password1!" if member_user.new_record?
member_user.password_confirmation = "Password1!" if member_user.new_record?
member_user.confirmed_at ||= Time.current if member_user.respond_to?(:confirmed_at)
member_user.approved = true if member_user.respond_to?(:approved=)
member_user.save!

seed_user = User.find_by(email: "test@example.com") || User.first || admin_user
UsersRole.find_or_create_by!(user: seed_user, role: admin_role, organization: organization)
UsersRole.find_or_create_by!(user: admin_user, role: admin_role, organization: organization)
UsersRole.find_or_create_by!(user: member_user, role: member_role, organization: organization)

[
  ["Food", "#F97316", "utensils"],
  ["Transport", "#2563EB", "car"],
  ["Utilities", "#16A34A", "bolt"],
  ["Entertainment", "#9333EA", "ticket"],
  ["Office", "#0F766E", "briefcase"]
].each_with_index do |(name, color, icon), index|
  category = Category.find_or_create_by!(organization: organization, name: name)
  category.update!(is_default: true, color: color, icon: icon, sort_order: index)
end

OrganizationPreference.find_or_create_by!(organization: organization)
UserPreference.find_or_create_by!(organization: organization, user: admin_user)
UserPreference.find_or_create_by!(organization: organization, user: member_user)
subscription = Subscription.find_or_create_by!(organization: organization) do |sub|
  sub.plan_name = "Team"
  sub.status = "active"
  sub.price_cents = 2900
  sub.currency = "USD"
  sub.current_period_start = Date.current.beginning_of_month
  sub.current_period_end = Date.current.end_of_month
end
BillingInvoice.find_or_create_by!(organization: organization, subscription: subscription, invoice_number: "INV-#{Date.current.strftime('%Y%m')}") do |invoice|
  invoice.invoice_date = Date.current.beginning_of_month
  invoice.amount_cents = subscription.price_cents
  invoice.currency = subscription.currency
  invoice.status = "paid"
  invoice.download_url = "/downloads/invoices/#{invoice.invoice_number}.pdf"
end
