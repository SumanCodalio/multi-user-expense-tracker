import React from "react";
import { Alert, AlertDescription, AlertTitle } from "../components/ui/alert";
import { Button } from "../components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";

import { ShieldCheck } from "lucide-react";
import { Link } from "react-router-dom";

export default function Settings() {
  return (
    <div className="w-full min-w-0 bg-background text-foreground overflow-x-hidden">
      <div className="flex w-full min-w-0 flex-col gap-6">
          <section className="w-full space-y-4">
      <h1 className="text-2xl font-semibold tracking-tight">Settings Overview</h1>
      <div className="grid gap-4 md:grid-cols-3">
      {[
      { label: "Users & Roles", route: "/settings/users" },
      { label: "General Preferences", route: "/settings/general" },
      { label: "Billing & Subscription", route: "/settings/billing" },
      ].map((item) => (
      <Card key={item.route}>
      <CardHeader><CardTitle className="text-lg">{item.label}</CardTitle></CardHeader>
      <CardContent><Button asChild variant="outline"><Link to={item.route}>Open</Link></Button></CardContent>
      </Card>
      ))}
      </div>
      </section>
  <section className="w-full">
      <Card>
      <CardContent className="p-4">
      <Alert>
      <ShieldCheck className="h-4 w-4" />
      <AlertTitle>Security & Privacy</AlertTitle>
      <AlertDescription>Role-based access, scoped data visibility, and audit-friendly updates.</AlertDescription>
      </Alert>
      </CardContent>
      </Card>
      </section>
      </div>
    </div>
  );
}