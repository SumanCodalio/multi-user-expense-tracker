# frozen_string_literal: true

module Api
  class RolesController < BaseController
    def index
      roles = Role.where(name: %w[admin member]).order(:name)
      render json: { results: roles.map { |role| { id: role.id, name: role.name } }, total: roles.count }
    end
  end
end
