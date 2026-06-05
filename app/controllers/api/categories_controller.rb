# frozen_string_literal: true

module Api
  class CategoriesController < BaseController
    include ExpenseResponseContract

    def index
      org = require_organization! or return
      categories = Category.where(organization: org).order(:sort_order, :name)
      render json: { results: categories.map { |category| category_json(category) }, total: categories.count }
    end

    def show
      category = find_category or return
      render json: category_json(category)
    end

    def create
      org = require_organization! or return
      category = Category.new(category_params)
      category.organization = org
      if category.save
        render json: category_json(category)
      else
        render_validation_errors(category)
      end
    end

    def update
      category = find_category or return
      if category.update(category_params.except(:organization_id))
        render json: category_json(category)
      else
        render_validation_errors(category)
      end
    end

    def destroy
      category = find_category or return
      if category.destroy
        render json: category_json(category).merge(message: "Category deleted successfully")
      else
        render_validation_errors(category)
      end
    end

    private
      def category_params
        params.permit(:name, :is_default, :color, :icon, :sort_order, :archived_at, :organization_id)
      end

      def find_category
        org = require_organization! or return
        org.categories.find(params[:id])
      rescue ActiveRecord::RecordNotFound
        render json: { error: "Not found" }, status: :not_found
        nil
      end
  end
end
