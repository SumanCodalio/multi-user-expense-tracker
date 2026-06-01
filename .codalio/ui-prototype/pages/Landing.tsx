import React from "react";
import { Badge } from "../components/ui/badge";
import { Button } from "../components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import Footer from "../components/Footer";

import { ArrowRight, PieChart, ShieldCheck, Users } from "lucide-react";
import { Link } from "react-router-dom";

export default function Landing() {
  return (
    <div className="w-full min-w-0 bg-background text-foreground overflow-x-hidden">
      <div className="mx-auto flex w-full max-w-7xl flex-col gap-10 px-4 py-8 sm:px-6 lg:px-8 min-w-0">
          <section className="w-full">
      <Card className="overflow-hidden border-0 bg-gradient-to-r from-primary to-accent text-primary-foreground shadow-md">
      <CardContent className="mx-auto flex max-w-5xl flex-col gap-6 p-8 md:p-12">
      <Badge className="w-fit bg-white/20 text-white hover:bg-white/20">Built for teams and finance owners</Badge>
      <div className="space-y-3">
      <h1 className="text-3xl font-semibold tracking-tight md:text-5xl">Take control of every dollar, together</h1>
      <p className="max-w-3xl text-primary-foreground/90 md:text-lg">Track expenses, manage budgets, and generate reports with role-based collaboration.</p>
      </div>
      <div className="flex flex-wrap items-center gap-3">
      <Button asChild size="lg" variant="secondary">
      <Link to="/dashboard">
      Go to Dashboard
      <ArrowRight className="h-4 w-4" />
      </Link>
      </Button>
      <Button asChild size="lg" variant="outline" className="border-white/40 bg-transparent text-white hover:bg-white/10 hover:text-white">
      <Link to="/expenses/add">Add Expense</Link>
      </Button>
      </div>
      </CardContent>
      </Card>
      </section>
  <section className="w-full space-y-4">
      <h2 className="text-2xl font-semibold tracking-tight">Why teams use ExpenseFlow</h2>
      <div className="grid gap-6 md:grid-cols-3">
      {[
      {
      icon: Users,
      title: "Multi-user roles",
      description: "Admins and members collaborate with clear permissions.",
      },
      {
      icon: PieChart,
      title: "Visual insights",
      description: "Understand trends with clear, interactive charts.",
      },
      {
      icon: ShieldCheck,
      title: "Secure by default",
      description: "Built with privacy and data protection in mind.",
      },
      ].map((feature) => (
      <Card key={feature.title} className="shadow-sm">
      <CardHeader className="space-y-3">
      <feature.icon className="h-5 w-5 text-primary" />
      <CardTitle className="text-lg">{feature.title}</CardTitle>
      </CardHeader>
      <CardContent>
      <p className="text-sm text-muted-foreground">{feature.description}</p>
      </CardContent>
      </Card>
      ))}
      </div>
      </section>
  <section className="w-full">
      <Card className="border bg-card shadow-sm">
      <CardContent className="flex flex-col items-start justify-between gap-4 p-6 md:flex-row md:items-center">
      <p className="text-lg font-medium">Start organizing expenses in minutes</p>
      <Button asChild>
      <Link to="/dashboard">Open Dashboard</Link>
      </Button>
      </CardContent>
      </Card>
      </section>
  <section className="w-full">
  <Footer />
  </section>
      </div>
    </div>
  );
}