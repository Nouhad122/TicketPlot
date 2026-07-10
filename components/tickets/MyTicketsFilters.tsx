import { Search, X } from "lucide-react";
import { Input } from "@/components/ui/input";
import type { TicketCategory, TicketStatus } from "@/types";

const STATUS_OPTIONS: { value: TicketStatus | ""; label: string }[] = [
  { value: "", label: "All Statuses" },
  { value: "awaiting_review", label: "Awaiting Review" },
  { value: "closed", label: "Closed" },
  { value: "failed", label: "Failed" },
];

const CATEGORY_OPTIONS: { value: TicketCategory | ""; label: string }[] = [
  { value: "", label: "All Categories" },
  { value: "billing", label: "Billing" },
  { value: "technical", label: "Technical" },
  { value: "general", label: "General" },
  { value: "account", label: "Account" },
  { value: "refund", label: "Refund" },
  { value: "other", label: "Other" },
];

export interface MyTicketsFiltersProps {
  search: string;
  onSearchChange: (v: string) => void;
  statusFilter: TicketStatus | "";
  onStatusChange: (v: TicketStatus | "") => void;
  categoryFilter: TicketCategory | "";
  onCategoryChange: (v: TicketCategory | "") => void;
  hasActiveFilters: boolean;
  onClearFilters: () => void;
}

const selectCls =
  "h-9 rounded-lg border border-slate-200 bg-white px-3 text-sm text-slate-700 shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 cursor-pointer";

export function MyTicketsFilters({
  search,
  onSearchChange,
  statusFilter,
  onStatusChange,
  categoryFilter,
  onCategoryChange,
  hasActiveFilters,
  onClearFilters,
}: MyTicketsFiltersProps) {
  return (
    <div className="flex flex-wrap items-center gap-3">
        <div className="relative flex-1 min-w-56">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" />
          <Input
            placeholder="Search by subject, customer…"
            value={search}
            onChange={(e) => onSearchChange(e.target.value)}
            className="pl-9"
          />
        </div>

        <select
          value={statusFilter}
          onChange={(e) => onStatusChange(e.target.value as TicketStatus | "")}
          className={selectCls}
        >
          {STATUS_OPTIONS.map((o) => (
            <option key={o.value} value={o.value}>
              {o.label}
            </option>
          ))}
        </select>

        <select
          value={categoryFilter}
          onChange={(e) => onCategoryChange(e.target.value as TicketCategory | "")}
          className={selectCls}
        >
          {CATEGORY_OPTIONS.map((o) => (
            <option key={o.value} value={o.value}>
              {o.label}
            </option>
          ))}
        </select>

        {hasActiveFilters && (
          <button
            onClick={onClearFilters}
            className="flex items-center gap-1.5 text-sm text-slate-500 hover:text-slate-700 transition-colors cursor-pointer"
          >
            <X className="w-3.5 h-3.5" />
            Clear all
          </button>
        )}
    </div>
  );
}
