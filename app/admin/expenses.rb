# frozen_string_literal: true

ActiveAdmin.register Expense do
  rhino_filters
  rhino_permit_params
end
