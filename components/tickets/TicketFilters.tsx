import { Search, X } from "lucide-react";
import { Input } from "@/components/ui/input";
import type { TicketCategory, TicketStatus, TicketUrgency } from "@/types";

const STATUS_OPTIONS: { value: TicketStatus | ""; label: string }[] = [
  { value: "", label: "All Statuses" },
  { value: "processing", label: "Processing" },
  { value: "ready_to_send", label: "Ready to Send" },
  { value: "retrying", label: "Retrying" },
  { value: "awaiting_review", label: "Awaiting Review" },
  { value: "assigned", label: "Assigned" },
  { value: "sent", label: "Sent" },
  { value: "failed", label: "Failed" },
  { value: "closed", label: "Closed" },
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

const URGENCY_OPTIONS: { value: TicketUrgency | ""; label: string }[] = [
  { value: "", label: "All Urgencies" },
  { value: "high", label: "High" },
  { value: "medium", label: "Medium" },
  { value: "low", label: "Low" },
];

const ASSIGNMENT_OPTIONS = [
  { value: "", label: "All Assignments" },
  { value: "assigned", label: "Assigned" },
  { value: "unassigned", label: "Unassigned" },
];

interface TicketFiltersProps {
  search: string;
  onSearchChange: (v: string) => void;
  statusFilter: string;
  onStatusChange: (v: string) => void;
  categoryFilter: string;
  onCategoryChange: (v: string) => void;
  urgencyFilter: string;
  onUrgencyChange: (v: string) => void;
  assignmentFilter: string;
  onAssignmentChange: (v: string) => void;
  hasActiveFilters: boolean;
  onClearFilters: () => void;
}

const selectCls =
  "h-9 rounded-lg border border-slate-200 bg-white px-3 text-sm text-slate-700 shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 cursor-pointer";

export function TicketFilters({
  search,
  onSearchChange,
  statusFilter,
  onStatusChange,
  categoryFilter,
  onCategoryChange,
  urgencyFilter,
  onUrgencyChange,
  assignmentFilter,
  onAssignmentChange,
  hasActiveFilters,
  onClearFilters,
}: TicketFiltersProps) {
  return (
    <div className="flex flex-wrap items-center gap-3">
      <div className="relative flex-1 min-w-56">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" />
        <Input
          placeholder="Search tickets, customers…"
          value={search}
          onChange={(e) => onSearchChange(e.target.value)}
          className="pl-9"
        />
      </div>

      <select
        value={statusFilter}
        onChange={(e) => onStatusChange(e.target.value)}
        className={selectCls}
      >
        {STATUS_OPTIONS.map((o) => (
          <option key={o.value} value={o.value}>{o.label}</option>
        ))}
      </select>

      <select
        value={categoryFilter}
        onChange={(e) => onCategoryChange(e.target.value)}
        className={selectCls}
      >
        {CATEGORY_OPTIONS.map((o) => (
          <option key={o.value} value={o.value}>{o.label}</option>
        ))}
      </select>

      <select
        value={urgencyFilter}
        onChange={(e) => onUrgencyChange(e.target.value)}
        className={selectCls}
      >
        {URGENCY_OPTIONS.map((o) => (
          <option key={o.value} value={o.value}>{o.label}</option>
        ))}
      </select>

      <select
        value={assignmentFilter}
        onChange={(e) => onAssignmentChange(e.target.value)}
        className={selectCls}
      >
        {ASSIGNMENT_OPTIONS.map((o) => (
          <option key={o.value} value={o.value}>{o.label}</option>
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
