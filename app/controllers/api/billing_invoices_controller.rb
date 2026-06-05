# frozen_string_literal: true

module Api
  class BillingInvoicesController < BaseController
    def index
      org = require_organization! or return
      invoices = BillingInvoice.where(organization: org).order(invoice_date: :desc)
      render json: { results: invoices.map { |invoice| invoice_json(invoice) }, total: invoices.count }
    end

    def show
      org = require_organization! or return
      invoice = BillingInvoice.where(organization: org).find(params[:id])
      render json: invoice_json(invoice)
    end

    private
      def invoice_json(invoice)
        invoice.as_json(only: %i[id subscription_id invoice_number invoice_date amount_cents currency status download_url created_at updated_at]).merge(formatted_amount: invoice.formatted_amount)
      end
  end
end
