import React from "react";
import { Button } from "../components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { Input } from "../components/ui/input";
import { Label } from "../components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../components/ui/select";
import { Slider } from "../components/ui/slider";
import { Switch } from "../components/ui/switch";
import { useEffect, useState } from "react";
import { useMutation, useQuery } from "@tanstack/react-query";
import { networkApiCallOnlyData } from "@rhino-project/core/lib";
import { useRhinoContext } from "@rhino-project/core";

export default function SettingsGeneral() {
    const { user } = useRhinoContext()
    const orgPref = useQuery<any>({ queryKey: ['organization_preference'], queryFn: () => networkApiCallOnlyData('/api/organization_preference') })
    const userPref = useQuery<any>({ queryKey: ['user_preference'], queryFn: () => networkApiCallOnlyData('/api/user_preference') })
    const updateOrg = useMutation({ mutationFn: (payload: any) => networkApiCallOnlyData('/api/organization_preference', { method: 'patch', data: payload } as any), onSuccess: () => orgPref.refetch() })
    const updateUser = useMutation({ mutationFn: (payload: any) => networkApiCallOnlyData('/api/user_preference', { method: 'patch', data: payload } as any), onSuccess: () => userPref.refetch() })
    const [organization, setOrganization] = useState("ExpenseFlow Inc")
    const [currency, setCurrency] = useState("usd")
    const [timezone, setTimezone] = useState("utc-5")
    const [dateFormat, setDateFormat] = useState("mm-dd-yyyy")
    const [notifications, setNotifications] = useState(true)
    const [highContrast, setHighContrast] = useState(false)
    const [textScale, setTextScale] = useState([100])
    const [reducedMotion, setReducedMotion] = useState(false)
    useEffect(() => {
      if (orgPref.data) {
        setCurrency(orgPref.data.currency ?? 'usd')
        setTimezone(orgPref.data.timezone ?? 'utc-5')
        setDateFormat(orgPref.data.date_format ?? 'mm-dd-yyyy')
        setNotifications(Boolean(orgPref.data.email_notifications ?? true))
      }
    }, [orgPref.data])
    useEffect(() => {
      if (userPref.data) {
        setHighContrast(Boolean(userPref.data.high_contrast ?? false))
        setTextScale([Number(userPref.data.text_scale ?? 100)])
        setReducedMotion(Boolean(userPref.data.reduced_motion ?? false))
      }
    }, [userPref.data])
    const savePreferences = () => {
      updateOrg.mutate({ currency, timezone, date_format: dateFormat, email_notifications: notifications })
      updateUser.mutate({ high_contrast: highContrast, text_scale: textScale[0], reduced_motion: reducedMotion })
    }
  return (
   <div className="w-full min-w-0 bg-background text-foreground overflow-x-hidden">
      <div className="flex w-full min-w-0 flex-col gap-6">
          <section><h1 className="text-2xl font-semibold tracking-tight">General Settings</h1><p className="text-muted-foreground">Configure organization preferences, notifications, and accessibility.</p></section>
  <section className="grid gap-6 lg:grid-cols-2">
      <Card>
      <CardHeader><CardTitle>Organization</CardTitle></CardHeader>
      <CardContent className="space-y-4">
      <div className="space-y-2"><Label>Organization name</Label><Input value={organization} onChange={(event) => setOrganization(event.target.value)} /></div>
      <div className="space-y-2"><Label>Currency</Label><Select value={currency} onValueChange={setCurrency}><SelectTrigger><SelectValue /></SelectTrigger><SelectContent className="bg-popover text-popover-foreground"><SelectItem value="usd">USD</SelectItem><SelectItem value="eur">EUR</SelectItem><SelectItem value="gbp">GBP</SelectItem></SelectContent></Select></div>
      <div className="space-y-2"><Label>Timezone</Label><Select value={timezone} onValueChange={setTimezone}><SelectTrigger><SelectValue /></SelectTrigger><SelectContent className="bg-popover text-popover-foreground"><SelectItem value="utc-5">UTC-5</SelectItem><SelectItem value="utc+0">UTC+0</SelectItem><SelectItem value="utc+8">UTC+8</SelectItem></SelectContent></Select></div>
      <div className="space-y-2"><Label>Date format</Label><Select value={dateFormat} onValueChange={setDateFormat}><SelectTrigger><SelectValue /></SelectTrigger><SelectContent className="bg-popover text-popover-foreground"><SelectItem value="mm-dd-yyyy">MM-DD-YYYY</SelectItem><SelectItem value="dd-mm-yyyy">DD-MM-YYYY</SelectItem></SelectContent></Select></div>
      <div className="flex items-center justify-between"><Label>Email notifications</Label><Switch checked={notifications} onCheckedChange={setNotifications} /></div>
      <Button onClick={savePreferences}>Save Preferences</Button>
      </CardContent>
      </Card>
      <Card>
      <CardHeader><CardTitle>Accessibility</CardTitle></CardHeader>
      <CardContent className="space-y-5">
      <div className="flex items-center justify-between"><Label>High contrast mode</Label><Switch checked={highContrast} onCheckedChange={setHighContrast} /></div>
      <div className="space-y-2"><Label>Text scale ({textScale[0]}%)</Label><Slider value={textScale} onValueChange={setTextScale} min={90} max={130} step={5} /></div>
      <div className="flex items-center justify-between"><Label>Reduced motion</Label><Switch checked={reducedMotion} onCheckedChange={setReducedMotion} /></div>
      <p className="text-sm text-muted-foreground">Signed in as {user?.email}</p>
      </CardContent>
      </Card>
      </section>
      </div>
    </div>
  );
}
