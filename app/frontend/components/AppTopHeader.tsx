import { useMemo } from "react";
import { useRhinoContext } from "@rhino-project/core";
import { initialsFor } from "../lib/expenseTracker";
import { signOut } from "../lib/auth";
import { Avatar, AvatarFallback } from "./ui/avatar";
import { Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbSeparator } from "./ui/breadcrumb";
import { Button } from "./ui/button";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "./ui/dropdown-menu";
import { Input } from "./ui/input";
import { useLocation, useNavigate } from "react-router-dom";
import { Bell, Plus, Search } from "lucide-react";
export default function AppTopHeader() {
  const location = useLocation()
  const navigate = useNavigate()
  const { user } = useRhinoContext()

  const crumbs = useMemo(() => {
    const segments = location.pathname.split("/").filter(Boolean)
    return segments.map((segment, index) => {
      const href = `/${segments.slice(0, index + 1).join("/")}`
      const label = segment
        .split("-")
        .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
        .join(" ")
      return { href, label }
    })
  }, [location.pathname])

  const openNotifications = () => {
    navigate("/profile")
  }

  return (
    <div className="flex w-full min-w-0 items-center justify-between gap-3">
      <div className="hidden min-w-0 items-center gap-3 md:flex">
        <Breadcrumb>
          <BreadcrumbList>
            <BreadcrumbItem>
              <BreadcrumbLink href="/dashboard">ExpenseFlow</BreadcrumbLink>
            </BreadcrumbItem>
            {crumbs.map((crumb) => (
              <div key={crumb.href} className="flex items-center gap-2">
                <BreadcrumbSeparator />
                <BreadcrumbItem>
                  <BreadcrumbLink href={crumb.href}>{crumb.label}</BreadcrumbLink>
                </BreadcrumbItem>
              </div>
            ))}
          </BreadcrumbList>
        </Breadcrumb>

        <div className="relative hidden lg:block">
          <Search className="pointer-events-none absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
          <Input className="w-64 pl-8" placeholder="Search expenses, users, reports..." />
        </div>
      </div>

      <div className="ml-auto flex items-center gap-2">
        <Button size="sm" onClick={() => navigate("/expenses/add")}>
          <Plus className="h-4 w-4" />
          <span className="hidden sm:inline">Quick Add</span>
        </Button>

        <Button size="icon" variant="outline" onClick={openNotifications}>
          <Bell className="h-4 w-4" />
        </Button>

        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" className="h-9 w-9 rounded-full p-0">
              <Avatar className="h-9 w-9">
                <AvatarFallback>{initialsFor(user)}</AvatarFallback>
              </Avatar>
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="bg-popover text-popover-foreground">
            <DropdownMenuItem onClick={() => navigate("/profile")}>Profile</DropdownMenuItem>
            <DropdownMenuItem onClick={async () => { await signOut(); navigate("/"); }}>
              Logout
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </div>
  )
}