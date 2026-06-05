import { Download } from "lucide-react";
import { Button } from "./ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "./ui/dropdown-menu";

type ExportActionsProps = {
  onExport?: (format: 'csv' | 'pdf') => void;
  isPending?: boolean;
};

export default function ExportActions({ onExport, isPending = false }: ExportActionsProps) {
  return (
    <div className="flex items-center gap-2">
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button variant="outline" disabled={isPending}>
            <Download className="h-4 w-4" />
            Export
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end" className="bg-popover text-popover-foreground">
          <DropdownMenuItem onClick={() => onExport?.('csv')}>CSV</DropdownMenuItem>
          <DropdownMenuItem onClick={() => onExport?.('pdf')}>PDF</DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  );
}
