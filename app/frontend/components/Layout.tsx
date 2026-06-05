import { NavLink, Outlet, useLocation, useNavigate } from "react-router-dom";
import { useRhinoContext } from "@rhino-project/core";
import { initialsFor } from "../lib/expenseTracker";
import { signOut } from "../lib/auth";
import { Avatar, AvatarFallback } from "./ui/avatar";
import { Button } from "./ui/button";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "./ui/dropdown-menu";
import { Separator } from "./ui/separator";
import { Sidebar, SidebarContent, SidebarFooter, SidebarGroup, SidebarGroupLabel, SidebarHeader, SidebarInset, SidebarMenu, SidebarMenuButton, SidebarMenuItem, SidebarProvider, SidebarTrigger } from "./ui/sidebar";
import { BarChart3, LayoutDashboard, Menu, PlusCircle, Receipt, Settings, Wallet } from "lucide-react";
import AppTopHeader from "./AppTopHeader"

export default function Layout() {
  const location = useLocation()
  const navigate = useNavigate()
  const { user } = useRhinoContext()
  const pathname = location.pathname

  const desktopNavLinks = [
    { label: "Dashboard", route: "/dashboard", icon: LayoutDashboard },
    { label: "Expenses", route: "/expenses", icon: Receipt },
    { label: "Reports", route: "/reports", icon: BarChart3 },
    { label: "Settings", route: "/settings", icon: Settings },
  ]

  const mobileTabs = [
    { label: "Dashboard", route: "/dashboard", icon: LayoutDashboard },
    { label: "Add Expense", route: "/expenses/add", icon: PlusCircle, emphasis: "primary" },
    { label: "Expenses", route: "/expenses", icon: Receipt },
    { label: "Reports", route: "/reports", icon: BarChart3 },
    { label: "More", route: "/settings", icon: Menu },
  ]

  const handleLogout = async () => {
    await signOut()
    navigate("/")
  }

  return (
    <SidebarProvider defaultOpen>
      <Sidebar collapsible="icon" variant="inset" className="border-r">
        <SidebarHeader>
          <div className="flex items-center gap-2 px-2 py-1">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-sidebar-primary text-sidebar-primary-foreground">
              <Wallet className="h-4 w-4" />
            </div>
            <div className="group-data-[collapsible=icon]:hidden">
              <p className="text-sm font-semibold text-sidebar-foreground">ExpenseFlow</p>
              <p className="text-xs text-sidebar-foreground/70">Multi-User Expense Tracker</p>
            </div>
          </div>
        </SidebarHeader>

        <SidebarContent>
          <SidebarGroup>
            <SidebarGroupLabel>Navigation</SidebarGroupLabel>
            <SidebarMenu>
              {desktopNavLinks.map((item) => (
                <SidebarMenuItem key={item.route}>
                  <SidebarMenuButton asChild isActive={pathname === item.route}>
                    <NavLink to={item.route}>
                      <item.icon />
                      <span>{item.label}</span>
                    </NavLink>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroup>
        </SidebarContent>

        <SidebarFooter>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" className="w-full justify-start gap-2 px-2">
                <Avatar className="h-7 w-7">
                  <AvatarFallback>{initialsFor(user)}</AvatarFallback>
                </Avatar>
                <span className="group-data-[collapsible=icon]:hidden">{user?.email ?? "My Account"}</span>
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="start" className="bg-popover text-popover-foreground">
              <DropdownMenuItem onClick={() => navigate("/profile")}>Profile</DropdownMenuItem>
              <DropdownMenuItem onClick={handleLogout}>Logout</DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </SidebarFooter>
      </Sidebar>

      <SidebarInset className="w-full min-w-0 pb-16 md:pb-0">
        <header className="sticky top-0 z-20 border-b bg-background/95 backdrop-blur">
          <div className="flex h-14 items-center gap-2 px-4 md:px-6">
            <SidebarTrigger />
            <Separator orientation="vertical" className="mx-1 h-5" />
            <AppTopHeader />
          </div>
        </header>

        <main className="w-full min-w-0 flex-1 p-4 md:p-6 lg:p-8">
          <Outlet />
        </main>

        <nav className="fixed inset-x-0 bottom-0 z-30 border-t bg-card md:hidden">
          <div className="grid grid-cols-5">
            {mobileTabs.map((tab) => {
              const active = pathname === tab.route
              return (
                <button
                  key={tab.route}
                  type="button"
                  onClick={() => navigate(tab.route)}
                  className={[
                    "flex flex-col items-center justify-center gap-1 py-2 text-[11px] transition-colors duration-200",
                    tab.emphasis === "primary"
                      ? "bg-primary text-primary-foreground"
                      : active
                        ? "text-primary"
                        : "text-muted-foreground",
                  ].join(" ")}
                >
                  <tab.icon className="h-4 w-4" />
                  <span>{tab.label}</span>
                </button>
              )
            })}
          </div>
        </nav>
      </SidebarInset>
    </SidebarProvider>
  )
}