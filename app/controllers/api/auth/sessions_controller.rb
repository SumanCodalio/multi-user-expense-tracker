# frozen_string_literal: true

module Api
  module Auth
    class SessionsController < DeviseTokenAuth::SessionsController
      protected
        def render_create_success
          render json: {
            data: @resource.token_validation_response,
            redirect_path: "/dashboard",
            message: "Signed in successfully"
          }
        end
    end
  end
end
