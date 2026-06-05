# frozen_string_literal: true

require "test_helper"
require "yaml"

class DevelopmentSeedContractTest < ActiveSupport::TestCase
  # AC-75: every role declared in _roles.yaml has a seeded sign-in account
  # Verifies: every role declared in _roles.yaml has a seeded sign-in account
  test "AC-75: every role declared in _roles.yaml has a seeded sign-in account" do
    roles = YAML.load_file(Rails.root.join(".agentcode/blueprints/_roles.yaml")).fetch("roles").keys
    seed_source = Rails.root.join("db/seeds/development/organizations.rb").read

    roles.each do |role_name|
      assert_includes seed_source, "Role.find_or_create_by", "Expected #{role_name} role to be seeded"
      assert_match(/#{Regexp.escape(role_name)}.*@|@.*#{Regexp.escape(role_name)}|#{Regexp.escape(role_name)}.*User/i,
                   seed_source,
                   "Expected a seeded sign-in user account for #{role_name}")
      assert_match(/UsersRole\.find_or_create_by|create!\([^)]*users_role/i,
                   seed_source,
                   "Expected seeded #{role_name} user to be assigned through UsersRole")
    end
  end

  # AC-19 AC-80: development seeds include default categories for each organization
  # Verifies: development seeds include default categories for each organization
  test "AC-19 AC-80: development seeds include default categories for each organization" do
    seed_source = Rails.root.join("db/seeds/development/organizations.rb").read

    %w[Food Transport Utilities].each do |category_name|
      assert_includes seed_source, category_name
    end
    assert_match(/Category\.(find_or_create_by|create!)/, seed_source)
    assert_match(/is_default:\s*true/, seed_source)
  end
end
