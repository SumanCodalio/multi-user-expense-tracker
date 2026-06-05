# frozen_string_literal: true

require "test_helper"

class Api::AuthenticationControllerTest < Rhino::TestCase::ControllerTest
  # AC-9: POST /api/auth registers a user with email and password
  # Verifies: POST /api/auth registers a user with email and password
  test "AC-9: POST /api/auth registers a user with email and password" do
    assert_difference "User.count", 1 do
      post "/api/auth", params: {
        email: "signup@example.test",
        password: "Str0ng!Passw0rd",
        password_confirmation: "Str0ng!Passw0rd",
        name: "Signup User",
        nickname: "signup"
      }, as: :json
    end

    assert_response_ok
    body = JSON.parse(response.body)
    assert_equal "signup@example.test", body.dig("data", "email") || body["email"]
  end

  # AC-10 AC-76: POST /api/auth rejects weak passwords with validation errors
  # Verifies: POST /api/auth rejects weak passwords with validation errors
  test "AC-10 AC-76: POST /api/auth rejects weak passwords with validation errors" do
    assert_no_difference "User.count" do
      post "/api/auth", params: {
        email: "weak-signup@example.test",
        password: "password",
        password_confirmation: "password",
        name: "Weak Signup"
      }, as: :json
    end

    assert_response_unprocessable
    body = JSON.parse(response.body)
    assert_match(/password/i, body.to_s)
  end

  # AC-11 AC-13: POST /api/auth/sign_in authenticates and returns dashboard-ready session tokens
  # Verifies: POST /api/auth/sign_in authenticates and returns dashboard-ready session tokens
  test "AC-11 AC-13: POST /api/auth/sign_in authenticates and returns dashboard-ready session tokens" do
    user = create(:user, email: "login@example.test", password: "Str0ng!Passw0rd")

    post "/api/auth/sign_in", params: { email: user.email, password: "Str0ng!Passw0rd" }, as: :json

    assert_response_ok
    assert response.headers[DeviseTokenAuth.headers_names[:"access-token"]].present?
    assert_match(/dashboard/i, response.body)
  end

  # AC-12: password recovery endpoint accepts a registered email
  # Verifies: password recovery endpoint accepts a registered email
  test "AC-12: password recovery endpoint accepts a registered email" do
    user = create(:user, email: "forgot@example.test")

    post "/api/auth/password", params: { email: user.email, redirect_url: "/auth/reset-password" }, as: :json

    assert_response_ok
    assert_match(/email|reset|password/i, response.body)
  end
end
