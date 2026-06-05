import React from "react";
import { Avatar, AvatarFallback } from "../components/ui/avatar";
import { Button } from "../components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { Label } from "../components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../components/ui/select";
import { Switch } from "../components/ui/switch";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "../components/ui/table";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useMutation, useQuery } from "@tanstack/react-query";
import { networkApiCallOnlyData } from "@rhino-project/core/lib";
import { useRhinoContext } from "@rhino-project/core";
import { initialsFor, roleName } from "../lib/expenseTracker";

export default function Profile() {
    const navigate = useNavigate()
    const { user, usersRoles } = useRhinoContext()
    const userPref = useQuery<any>({ queryKey: ['user_preference'], queryFn: () => networkApiCallOnlyData('/api/user_preference') })
    const updateUser = useMutation({ mutationFn: (payload: any) => networkApiCallOnlyData('/api/user_preference', { method: 'patch', data: payload } as any), onSuccess: () => userPref.refetch() })
    const [theme, setTheme] = useState("system")
    const [emailNotifications, setEmailNotifications] = useState(true)
    const [weeklySummary, setWeeklySummary] = useState(true)
    useEffect(() => {
      if (userPref.data) {
        setTheme(userPref.data.theme ?? 'system')
        setEmailNotifications(Boolean(userPref.data.email_notifications ?? true))
        setWeeklySummary(Boolean(userPref.data.weekly_summary ?? true))
      }
    }, [userPref.data])
    const savePreferences = () => updateUser.mutate({ theme, email_notifications: emailNotifications, weekly_summary: weeklySummary })
    const memberships = usersRoles ?? user?.users_roles ?? []
  return (
   <div className="w-full min-w-0 bg-background text-foreground overflow-x-hidden">
      <div className="flex w-full min-w-0 flex-col gap-6">
          <section className="grid gap-6 lg:grid-cols-[1fr_2fr]">
      <Card>
      <CardContent className="flex flex-col items-center gap-4 p-6 text-center">
      <Avatar className="h-20 w-20"><AvatarFallback>{initialsFor(user)}</AvatarFallback></Avatar>
      <div><h1 className="text-2xl font-semibold">{user?.name || user?.nickname || 'My Account'}</h1><p className="text-muted-foreground">{user?.email}</p></div>
      <div className="flex gap-2"><Button variant="outline" onClick={() => navigate("/profile")}>Edit Profile</Button><Button onClick={() => navigate("/auth/reset-password")}>Change Password</Button></div>
      </CardContent>
      </Card>
      <Card>
      <CardHeader><CardTitle>Preferences</CardTitle></CardHeader>
      <CardContent className="space-y-4">
      <div className="space-y-2"><Label>Theme</Label><Select value={theme} onValueChange={setTheme}><SelectTrigger><SelectValue /></SelectTrigger><SelectContent className="bg-popover text-popover-foreground"><SelectItem value="system">System</SelectItem><SelectItem value="light">Light</SelectItem><SelectItem value="dark">Dark</SelectItem></SelectContent></Select></div>
      <div className="flex items-center justify-between"><Label>Email notifications</Label><Switch checked={emailNotifications} onCheckedChange={setEmailNotifications} /></div>
      <div className="flex items-center justify-between"><Label>Weekly summary</Label><Switch checked={weeklySummary} onCheckedChange={setWeeklySummary} /></div>
      <Button onClick={savePreferences}>Save Preferences</Button>
      </CardContent>
      </Card>
      </section>
  <section>
      <Card>
      <CardHeader><CardTitle>Account activity</CardTitle></CardHeader>
      <CardContent>
      <Table>
      <TableHeader><TableRow><TableHead>Organization</TableHead><TableHead>Role</TableHead><TableHead>Status</TableHead></TableRow></TableHeader>
      <TableBody>
      {memberships.map((row: any) => (
      <TableRow key={row.id}><TableCell>{row.organization?.name ?? 'Default organization'}</TableCell><TableCell>{roleName(row)}</TableCell><TableCell>Active</TableCell></TableRow>
      ))}
      </TableBody>
      </Table>
      </CardContent>
      </Card>
      </section>
      </div>
    </div>
  );
}
