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

export default function SettingsUsers() {
    const [showInvite, setShowInvite] = useState(false)
    const users = [
      { name: "Alex Rivera", email: "alex@expenseflow.io", role: "Admin", status: "Active", initials: "AR" },
      { name: "Sam Chen", email: "sam@expenseflow.io", role: "Member", status: "Active", initials: "SC" },
      { name: "Jordan Lee", email: "jordan@expenseflow.io", role: "Member", status: "Invited", initials: "JL" },
    ]
    if (showInvite) {
      window.setTimeout(() => setShowInvite(false), 150)
    }
    const [email, setEmail] = useState("")
    const [role, setRole] = useState("member")
    const sendInvite = () => {
      if (!email.trim()) return
      window.alert(`Invite sent to ${email} as ${role}.`)
      setEmail("")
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
      {users.map((user) => (
      <TableRow key={user.email}>
      <TableCell><div className="flex items-center gap-2"><Avatar className="h-8 w-8"><AvatarFallback>{user.initials}</AvatarFallback></Avatar><div><p className="font-medium">{user.name}</p><p className="text-xs text-muted-foreground">{user.email}</p></div></div></TableCell>
      <TableCell>{user.role}</TableCell>
      <TableCell><Badge variant={user.status === "Active" ? "default" : "secondary"}>{user.status}</Badge></TableCell>
      <TableCell>
      <DropdownMenu>
      <DropdownMenuTrigger asChild><Button size="icon" variant="ghost"><MoreHorizontal className="h-4 w-4" /></Button></DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="bg-popover text-popover-foreground">
      <DropdownMenuItem onClick={() => window.alert(`Change role for ${user.name}`)}>Change Role</DropdownMenuItem>
      <DropdownMenuItem onClick={() => window.alert(`Deactivate ${user.name}`)}>Deactivate</DropdownMenuItem>
      <DropdownMenuItem onClick={() => window.alert(`Resend invite to ${user.name}`)}>Resend Invite</DropdownMenuItem>
      </DropdownMenuContent>
      </DropdownMenu>
      </TableCell>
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
      <div className="space-y-2"><Label>Role</Label><Select value={role} onValueChange={setRole}><SelectTrigger><SelectValue /></SelectTrigger><SelectContent className="bg-popover text-popover-foreground"><SelectItem value="member">Member</SelectItem><SelectItem value="admin">Admin</SelectItem></SelectContent></Select></div>
      <Button onClick={sendInvite}>Send Invite</Button>
      </CardContent>
      </Card>
      </section>
      </div>
    </div>
  );
}