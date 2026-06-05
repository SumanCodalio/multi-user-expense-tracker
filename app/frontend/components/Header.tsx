import { Link } from "react-router-dom";
import { Wallet } from "lucide-react";
import { Button } from "./ui/button";

export default function Header() {
  return (
    <header className="border-b bg-background/95 backdrop-blur">
      <div className="mx-auto flex h-14 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link to="/" className="flex items-center gap-2 text-sm font-semibold">
          <Wallet className="h-4 w-4 text-primary" />
          ExpenseFlow
        </Link>
        <div className="flex items-center gap-2">
          <Button asChild variant="ghost" size="sm">
            <Link to="/dashboard">Dashboard</Link>
          </Button>
          <Button asChild size="sm">
            <Link to="/expenses/add">Add Expense</Link>
          </Button>
        </div>
      </div>
    </header>
  );
}
