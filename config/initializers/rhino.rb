# frozen_string_literal: true

Rhino.setup do |config|
  # ==> Owner configuration
  # The auth owner class
  # config.auth_owner = 'User'

  # The base owner class
  config.base_owner = "Organization"

  # ==> Resource Configuration

  # Include Rhino::Resource::ActiveRecordExtension by default
  # config.auto_include_active_record = true

  # The root path for the api ie '/api'
  # config.namespace = :api

  # Authentication
  # config.allow_signup = true

  # The list of resources exposed in the API
  config.resources += [ "User", "Account" ]
  config.resources += [ "Organization", "UsersRole", "Role", "UsersRoleInvite" ]
  config.resources += [ "Category" ]
  config.resources += [ "Expense" ]
  config.resources += [ "Budget" ]
  config.resources += [ "BudgetAlert" ]
  config.resources += [ "ReportExport" ]
  config.resources += [ "OrganizationPreference" ]
  config.resources += [ "UserPreference" ]
  config.resources += [ "Subscription" ]
  config.resources += [ "BillingInvoice" ]
end
