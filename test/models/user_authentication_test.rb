# frozen_string_literal: true

require "test_helper"

class UserAuthenticationTest < ActiveSupport::TestCase
  # AC-9: users can register with email and password fields
  # Verifies: users can register with email and password fields
  test "AC-9: users can register with email and password fields" do
    user = User.new(
      email: "new-user@example.test",
      password: "Str0ng!Passw0rd",
      password_confirmation: "Str0ng!Passw0rd",
      name: "New User",
      nickname: "newbie",
      approved: true,
      confirmed_at: Time.current,
      uid: "new-user@example.test"
    )

    assert user.valid?, user.errors.full_messages.to_sentence
  end

  # AC-10 AC-76: weak registration passwords are rejected with validation errors
  # Verifies: weak registration passwords are rejected with validation errors
  test "AC-10 AC-76: weak registration passwords are rejected with validation errors" do
    weak_passwords = ["password", "abcdefgh", "ABCDEFGH", "12345678", "NoNumbers!", "nonumbers1"]

    weak_passwords.each do |password|
      user = User.new(
        email: "weak-#{password.parameterize}@example.test",
        password: password,
        password_confirmation: password,
        name: "Weak Password",
        nickname: "weak",
        approved: true,
        confirmed_at: Time.current,
        uid: "weak-#{password.parameterize}@example.test"
      )

      assert_not user.valid?, "Expected #{password.inspect} to violate the strong password policy"
      assert user.errors[:password].any?, "Expected password validation errors for #{password.inspect}"
    end
  end
end
