import React from "react";
import { Avatar, AvatarFallback } from "../components/ui/avatar";
import { Badge } from "../components/ui/badge";
import { Button } from "../components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "../components/ui/dropdown-menu";
import { Input } from "../components/ui/input";
import { Label } from "../components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../components/ui/select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "../components/ui/table";

import { MoreHorizontal, UserPlus } from "lucide-react";
import { useState } from "react";
import { useMutation } from "@tanstack/react-query";
import { networkApiCallOnlyData } from "@rhino-project/core/lib";
import { useBaseOwnerId, useModelCreate, useModelDelete, useModelIndex, useModelUpdate } from "@rhino-project/core/hooks";
import { initialsFor, roleName, userName } from "../lib/expenseTracker";

export default function SettingsUsers() {
    const baseOwnerId = useBaseOwnerId()
    const [showInvite, setShowInvite] = useState(false)
    const { resources: usersRoleResources } = useModelIndex('users_role')
    const { resources: inviteResources } = useModelIndex('users_role_invite')
    const { resources: roleResources } = useModelIndex('role')
    const { mutate: createInvite } = useModelCreate('users_role_invite', { onSuccess: () => { setEmail(""); setShowInvite(false) } })
    const { mutate: updateMembership } = useModelUpdate('users_role')
    const { mutate: deleteMembership } = useModelDelete('users_role')
    const { mutate: deleteInvite } = useModelDelete('users_role_invite')
    const resendInvite = useMutation({ mutationFn: (id: number) => networkApiCallOnlyData(`/api/users_role_invites/${id}/resend`, { method: 'post' } as any) })
    const users = usersRoleResources?.results ?? []
    const invites = inviteResources?.results ?? []
    const roles = roleResources?.results ?? []
    const [email, setEmail] = useState("")
    const [role, setRole] = useState("member")
    const sendInvite = () => {
      const selectedRole = roles.find((item: any) => item.name === role) ?? roles[0]
      createInvite({ email, role_id: selectedRole?.id, organization_id: baseOwnerId })
    }
  return (
   <div className="w-full min-w-0 bg-background text-foreground overflow-x-hidden">
      <div className="flex w-full min-w-0 flex-col gap-6">
          <section className="w-full space-y-4">
      <Card>
      <CardHeader className="flex flex-row items-center justify-between">
      <CardTitle>Team Access</CardTitle>
      <Button onClick={() => setShowInvite(true)}><UserPlus className="h-4 w-4" />Invite User</Button>
      </CardHeader>
      <CardContent>
      <div className="overflow-x-auto">
      <Table>
      <TableHeader><TableRow><TableHead>User</TableHead><TableHead>Role</TableHead><TableHead>Status</TableHead><TableHead className="w-[70px]" /></TableRow></TableHeader>
      <TableBody>
      {users.map((user: any) => (
      <TableRow key={user.id}>
      <TableCell><div className="flex items-center gap-2"><Avatar className="h-8 w-8"><AvatarFallback>{initialsFor(user.user)}</AvatarFallback></Avatar><div><p className="font-medium">{userName(user)}</p><p className="text-xs text-muted-foreground">{user.user?.email ?? user.email}</p></div></div></TableCell>
      <TableCell>{roleName(user)}</TableCell>
      <TableCell><Badge variant="default">Active</Badge></TableCell>
      <TableCell>
      <DropdownMenu>
      <DropdownMenuTrigger asChild><Button size="icon" variant="ghost"><MoreHorizontal className="h-4 w-4" /></Button></DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="bg-popover text-popover-foreground">
      {roles.map((role: any) => <DropdownMenuItem key={role.id} onClick={() => updateMembership({ id: user.id, role_id: role.id })}>Change Role to {role.name}</DropdownMenuItem>)}
      <DropdownMenuItem onClick={() => deleteMembership({ id: user.id })}>Deactivate</DropdownMenuItem>
      </DropdownMenuContent>
      </DropdownMenu>
      </TableCell>
      </TableRow>
      ))}
      {invites.map((invite: any) => (
      <TableRow key={`invite-${invite.id}`}>
      <TableCell><div className="flex items-center gap-2"><Avatar className="h-8 w-8"><AvatarFallback>{initialsFor({ email: invite.email })}</AvatarFallback></Avatar><div><p className="font-medium">Pending invitation</p><p className="text-xs text-muted-foreground">{invite.email}</p></div></div></TableCell>
      <TableCell>{roleName(invite)}</TableCell>
      <TableCell><Badge variant="secondary">Invited</Badge></TableCell>
      <TableCell><DropdownMenu><DropdownMenuTrigger asChild><Button size="icon" variant="ghost"><MoreHorizontal className="h-4 w-4" /></Button></DropdownMenuTrigger><DropdownMenuContent align="end" className="bg-popover text-popover-foreground"><DropdownMenuItem onClick={() => resendInvite.mutate(invite.id)}>Resend Invite</DropdownMenuItem><DropdownMenuItem onClick={() => deleteInvite({ id: invite.id })}>Revoke Invite</DropdownMenuItem></DropdownMenuContent></DropdownMenu></TableCell>
      </TableRow>
      ))}
      </TableBody>
      </Table>
      </div>
      </CardContent>
      </Card>
      </section>
  <section className="w-full max-w-xl">
      <Card>
      <CardHeader><CardTitle>Invite Team Member</CardTitle></CardHeader>
      <CardContent className="space-y-4">
      <div className="space-y-2"><Label htmlFor="email">Email</Label><Input id="email" value={email} onChange={(event) => setEmail(event.target.value)} placeholder="name@company.com" /></div>
      <div className="space-y-2"><Label>Role</Label><Select value={role} onValueChange={setRole}><SelectTrigger><SelectValue /></SelectTrigger><SelectContent className="bg-popover text-popover-foreground">{roles.map((role: any) => <SelectItem key={role.id} value={role.name}>{role.name}</SelectItem>)}</SelectContent></Select></div>
      <Button onClick={sendInvite}>Send Invite</Button>
      </CardContent>
      </Card>
      </section>
      </div>
    </div>
  );
}