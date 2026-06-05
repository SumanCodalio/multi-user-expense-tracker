# frozen_string_literal: true

module ExpenseResponseContract
  extend ActiveSupport::Concern

  private
    def expense_json(expense, message: nil)
      data = {
        id: expense.id,
        amount: format_decimal(expense.amount),
        amount_cents: expense.amount_cents,
        formatted_amount: expense.formatted_amount,
        date: expense.date&.iso8601,
        description: expense.description,
        merchant: expense.merchant,
        notes: expense.notes,
        status: expense.status,
        receipt_url: expense.receipt_link,
        category: category_json(expense.category),
        user: user_json(expense.user),
        organization_id: expense.organization_id,
        created_at: expense.created_at&.iso8601,
        updated_at: expense.updated_at&.iso8601
      }
      data[:message] = message if message
      data
    end

    def category_json(category)
      return nil unless category

      {
        id: category.id,
        name: category.name,
        is_default: category.is_default,
        color: category.color,
        icon: category.icon,
        sort_order: category.sort_order,
        archived_at: category.archived_at&.iso8601,
        expense_count: category.expense_count,
        budget_count: category.budget_count
      }
    end

    def user_json(user)
      return nil unless user

      { id: user.id, name: user.name, email: user.email }
    end

    def format_decimal(value)
      return nil if value.nil?

      format("%.2f", value.to_d)
    end
end
