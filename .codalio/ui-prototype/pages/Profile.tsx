import React from "react";
import { Avatar, AvatarFallback } from "../components/ui/avatar";
import { Badge } from "../components/ui/badge";
import { Button } from "../components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { Label } from "../components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../components/ui/select";
import { Switch } from "../components/ui/switch";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "../components/ui/table";

import { useState } from "react";

export default function Profile() {
    const [theme, setTheme] = useState("system")
    const [emailNotifications, setEmailNotifications] = useState(true)
    const [weeklySummary, setWeeklySummary] = useState(true)
  return (
   <div className="w-full min-w-0 bg-background text-foreground overflow-x-hidden">
      <div className="flex w-full min-w-0 flex-col gap-6">
          <section className="w-full space-y-4">
      <h1 className="text-2xl font-semibold tracking-tight">My Profile</h1>
      <div className="grid gap-6 lg:grid-cols-2">
      <Card>
      <CardHeader><CardTitle>Profile Summary</CardTitle></CardHeader>
      <CardContent className="space-y-4">
      <div className="flex items-center gap-3"><Avatar className="h-12 w-12"><AvatarFallback>AR</AvatarFallback></Avatar><div><p className="font-medium">Alex Rivera</p><p className="text-sm text-muted-foreground">alex@expenseflow.io</p></div><Badge>Admin</Badge></div>
      <div className="flex gap-2"><Button variant="outline" onClick={() => window.alert("Edit profile")}>Edit Profile</Button><Button onClick={() => window.alert("Change password")}>Change Password</Button></div>
      </CardContent>
      </Card>
      <Card>
      <CardHeader><CardTitle>Preferences</CardTitle></CardHeader>
      <CardContent className="space-y-4">
      <div className="space-y-2"><Label>Theme</Label><Select value={theme} onValueChange={setTheme}><SelectTrigger><SelectValue /></SelectTrigger><SelectContent className="bg-popover text-popover-foreground"><SelectItem value="system">System</SelectItem><SelectItem value="light">Light</SelectItem><SelectItem value="dark">Dark</SelectItem></SelectContent></Select></div>
      <div className="flex items-center justify-between"><Label htmlFor="email-notif">Email notifications</Label><Switch id="email-notif" checked={emailNotifications} onCheckedChange={setEmailNotifications} /></div>
      <div className="flex items-center justify-between"><Label htmlFor="weekly">Weekly summary</Label><Switch id="weekly" checked={weeklySummary} onCheckedChange={setWeeklySummary} /></div>
      <Button onClick={() => window.alert("Preferences saved")}>Save Preferences</Button>
      </CardContent>
      </Card>
      </div>
      </section>
  <section className="w-full">
      <Card>
      <CardHeader><CardTitle>Recent account activity</CardTitle></CardHeader>
      <CardContent>
      <div className="overflow-x-auto">
      <Table>
      <TableHeader><TableRow><TableHead>Date</TableHead><TableHead>Event</TableHead><TableHead>IP</TableHead></TableRow></TableHeader>
      <TableBody>
      {[
      ["2026-05-29 09:21", "Signed in", "192.168.1.10"],
      ["2026-05-28 17:44", "Exported financial report", "192.168.1.10"],
      ["2026-05-26 11:03", "Updated profile settings", "192.168.1.9"],
      ].map((row) => (
      <TableRow key={row[0]}><TableCell>{row[0]}</TableCell><TableCell>{row[1]}</TableCell><TableCell>{row[2]}</TableCell></TableRow>
      ))}
      </TableBody>
      </Table>
      </div>
      </CardContent>
      </Card>
      </section>
      </div>
    </div>
  );
}