import React from "react";
import { Button } from "../components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { Input } from "../components/ui/input";
import { Label } from "../components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../components/ui/select";
import { Slider } from "../components/ui/slider";
import { Switch } from "../components/ui/switch";

import { useState } from "react";

export default function SettingsGeneral() {
    const [organization, setOrganization] = useState("ExpenseFlow Inc")
    const [currency, setCurrency] = useState("usd")
    const [timezone, setTimezone] = useState("utc-5")
    const [dateFormat, setDateFormat] = useState("mm-dd-yyyy")
    const [notifications, setNotifications] = useState(true)
    const [highContrast, setHighContrast] = useState(false)
    const [textScale, setTextScale] = useState([100])
    const [reducedMotion, setReducedMotion] = useState(false)
  return (
   <div className="w-full min-w-0 bg-background text-foreground overflow-x-hidden">
      <div className="flex w-full min-w-0 flex-col gap-6">
          <section className="w-full max-w-3xl">
      <Card>
      <CardHeader><CardTitle>Organization Preferences</CardTitle></CardHeader>
      <CardContent className="space-y-4">
      <div className="grid gap-4 sm:grid-cols-2">
      <div className="space-y-2"><Label htmlFor="org">Organization name</Label><Input id="org" value={organization} onChange={(event) => setOrganization(event.target.value)} /></div>
      <div className="space-y-2"><Label>Currency</Label><Select value={currency} onValueChange={setCurrency}><SelectTrigger><SelectValue /></SelectTrigger><SelectContent className="bg-popover text-popover-foreground"><SelectItem value="usd">USD</SelectItem><SelectItem value="eur">EUR</SelectItem><SelectItem value="gbp">GBP</SelectItem></SelectContent></Select></div>
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
      <div className="space-y-2"><Label>Timezone</Label><Select value={timezone} onValueChange={setTimezone}><SelectTrigger><SelectValue /></SelectTrigger><SelectContent className="bg-popover text-popover-foreground"><SelectItem value="utc-5">UTC-5</SelectItem><SelectItem value="utc+0">UTC+0</SelectItem><SelectItem value="utc+8">UTC+8</SelectItem></SelectContent></Select></div>
      <div className="space-y-2"><Label>Date format</Label><Select value={dateFormat} onValueChange={setDateFormat}><SelectTrigger><SelectValue /></SelectTrigger><SelectContent className="bg-popover text-popover-foreground"><SelectItem value="mm-dd-yyyy">MM-DD-YYYY</SelectItem><SelectItem value="dd-mm-yyyy">DD-MM-YYYY</SelectItem></SelectContent></Select></div>
      </div>
      <div className="flex items-center justify-between rounded-lg border p-3"><Label htmlFor="notifications">Email notifications</Label><Switch id="notifications" checked={notifications} onCheckedChange={setNotifications} /></div>
      <Button onClick={() => window.alert("General settings saved")}>Save Preferences</Button>
      </CardContent>
      </Card>
      </section>
  <section className="w-full max-w-2xl">
      <Card>
      <CardHeader><CardTitle>Accessibility</CardTitle></CardHeader>
      <CardContent className="space-y-5">
      <div className="flex items-center justify-between"><Label htmlFor="contrast">High contrast</Label><Switch id="contrast" checked={highContrast} onCheckedChange={setHighContrast} /></div>
      <div className="space-y-2"><Label>Text scale: {textScale[0]}%</Label><Slider value={textScale} onValueChange={setTextScale} min={80} max={140} step={5} /></div>
      <div className="flex items-center justify-between"><Label htmlFor="motion">Reduced motion</Label><Switch id="motion" checked={reducedMotion} onCheckedChange={setReducedMotion} /></div>
      </CardContent>
      </Card>
      </section>
      </div>
    </div>
  );
}