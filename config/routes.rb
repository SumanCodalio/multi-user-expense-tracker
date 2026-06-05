# frozen_string_literal: true

Rails.application.routes.draw do
  # Define your application routes per the DSL in https://guides.rubyonrails.org/routing.html

  devise_for :admin_users, ActiveAdmin::Devise.config

  # We introspect the models to create the admin interface
  # https://github.com/activeadmin/activeadmin/issues/783#issuecomment-244587442
  ActiveAdmin.routes(self) rescue ActiveAdmin::DatabaseHitDuringLoad

  mount MissionControl::Jobs::Engine, at: "/jobs"

  devise_scope :user do
    post "api/auth/sign_in", to: "api/auth/sessions#create", as: :api_auth_sign_in
  end

  namespace :api do
    get "dashboard/summary", to: "dashboard#summary"
    get "reports/financial", to: "reports#financial"
    post "budgets/bulk", to: "budgets_bulk#create"

    get "organization_preference", to: "preferences#organization_show"
    patch "organization_preference", to: "preferences#organization_update"
    put "organization_preference", to: "preferences#organization_update"
    get "user_preference", to: "preferences#user_show"
    patch "user_preference", to: "preferences#user_update"
    put "user_preference", to: "preferences#user_update"

    resources :categories
    resources :expenses
    resources :budgets
    resources :report_exports, only: %i[create]
    resources :users_roles, only: %i[index update destroy]
    resources :users_role_invites, only: %i[index create destroy] do
      post :resend, on: :member
    end
    resources :roles, only: %i[index]
    resources :subscriptions, only: %i[index show]
    resources :billing_invoices, only: %i[index show]
  end

  constraints lambda { |req| !req.xhr? && req.format.html? && !req.path.starts_with?("/api/") && !req.path.starts_with?("/rails/") && !req.path.starts_with?("/jobs") } do # rubocop:disable Layout/LineLength
    get "*path", to: "frontend#root"
  end
  root to: "frontend#root", via: :get
end
