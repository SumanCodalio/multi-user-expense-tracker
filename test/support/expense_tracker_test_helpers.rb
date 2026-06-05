# frozen_string_literal: true

module ExpenseTrackerTestHelpers
  def parsed_json
    JSON.parse(response.body)
  end

  def role_record(name)
    Role.find_or_create_by!(name: name)
  end

  def create_org_user(role_name: "admin", organization: nil, **user_attrs)
    organization ||= create(:organization)
    user = create(:user, **user_attrs)
    create(:users_role, user: user, organization: organization, role: role_record(role_name))
    [user, organization]
  end

  def create_category_for(organization, **attrs)
    create(:category, { organization: organization, name: "Food", is_default: false }.merge(attrs))
  end

  def create_expense_for(organization, user, category: nil, **attrs)
    category ||= create_category_for(organization)
    create(:expense, {
      organization: organization,
      user: user,
      category: category,
      amount: 42.50,
      date: Date.new(2026, 6, 1),
      description: "Team lunch",
      merchant: "Cafe Rhino",
      notes: "Client meeting"
    }.merge(attrs))
  end

  def assert_json_keys(hash, *keys)
    keys.flatten.each do |key|
      assert hash.key?(key.to_s), "Expected JSON object to include #{key.inspect}; got #{hash.keys.inspect}"
    end
  end
end
