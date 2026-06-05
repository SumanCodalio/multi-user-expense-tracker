# frozen_string_literal: true

class UsersRoleInviteMailer < ApplicationMailer
  def invitation(invite)
    @invite = invite
    @organization = invite.organization
    @registration_url = invite.registration_url
    mail(to: invite.email, subject: "Invitation to join #{@organization.name}")
  end
end
