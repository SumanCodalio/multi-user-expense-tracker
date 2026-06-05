# frozen_string_literal: true

AdminUser.find_or_create_by(email: "admin@example.com") do |u|
  u.password = "password"
end

User.find_or_create_by(email: "test@example.com") do |u|
  u.name = "Test User"
  u.password = "Password1!"
  u.password_confirmation = "Password1!"
  u.confirmed_at = DateTime.now
  u.approved = true if u.respond_to?(:approved=)
end
