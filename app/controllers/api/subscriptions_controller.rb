# frozen_string_literal: true

module Api
  class SubscriptionsController < BaseController
    def show
      org = require_organization! or return
      subscription = Subscription.where(organization: org).find_by(id: params[:id]) || Subscription.find_or_create_by!(organization: org)
      render json: subscription_json(subscription)
    end

    def index
      org = require_organization! or return
      subscriptions = Subscription.where(organization: org)
      render json: { results: subscriptions.map { |subscription| subscription_json(subscription) }, total: subscriptions.count }
    end

    private
      def subscription_json(subscription)
        subscription.as_json(only: %i[id plan_name status price_cents currency active_users_limit monthly_records_limit current_period_start current_period_end created_at updated_at]).merge(formatted_price: subscription.formatted_price)
      end
  end
end
