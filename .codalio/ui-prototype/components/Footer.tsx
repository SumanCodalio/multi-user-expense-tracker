import { Link } from "react-router-dom";
import { Separator } from "./ui/separator";

export default function Footer() {
  return (
    <footer className="text-sm text-muted-foreground">
      <Separator className="mb-4" />
      <div className="mx-auto flex max-w-7xl flex-col gap-2 px-4 pb-8 sm:px-6 lg:px-8 md:flex-row md:items-center md:justify-between">
        <p>© ExpenseFlow</p>
        <div className="flex items-center gap-4">
          <Link className="hover:text-foreground" to="/settings/general">
            Privacy
          </Link>
          <Link className="hover:text-foreground" to="/settings/billing">
            Billing
          </Link>
        </div>
      </div>
    </footer>
  );
}
