import Link from "next/link";
import { Eye, ChevronsUpDown, ChevronUp, ChevronDown } from "lucide-react";
import { StatusBadge } from "./StatusBadge";
import { UrgencyBadge } from "./UrgencyBadge";
import { CATEGORY_LABELS, formatDate } from "@/lib/formatters";
import type { Profile, Ticket, TicketCategory } from "@/types";

export type SortField = "id" | "customer_name" | "category" | "urgency" | "status" | "created_at";

interface TicketTableProps {
  tickets: Ticket[];
  profiles?: Profile[];
  sortField: SortField;
  sortDir: "asc" | "desc";
  onSort: (field: SortField) => void;
}

const COLUMNS: { key: SortField; label: string; sortable: boolean }[] = [
  { key: "id", label: "Ticket ID", sortable: true },
  { key: "customer_name", label: "Customer", sortable: true },
  { key: "category", label: "Category", sortable: true },
  { key: "urgency", label: "Urgency", sortable: true },
  { key: "status", label: "Status", sortable: true },
  { key: "created_at", label: "Created At", sortable: true },
];

export function TicketTable({ tickets, profiles, sortField, sortDir, onSort }: TicketTableProps) {
  const showAssignedCol = profiles !== undefined;
  const profilesMap = new Map((profiles ?? []).map((p) => [p.id, p]));

  return (
    <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white">
      <table className="w-full text-sm">
        <thead>
          <tr className="border-b border-slate-200 bg-slate-50">
            {COLUMNS.map((col) => (
              <th
                key={col.key}
                className="px-4 py-3 text-left font-medium text-slate-500 whitespace-nowrap"
              >
                {col.sortable ? (
                  <button
                    onClick={() => onSort(col.key)}
                    className="flex items-center gap-1.5 hover:text-slate-900 transition-colors group cursor-pointer"
                  >
                    {col.label}
                    <SortIcon active={sortField === col.key} dir={sortDir} />
                  </button>
                ) : (
                  col.label
                )}
              </th>
            ))}
            {showAssignedCol && (
              <th className="px-4 py-3 text-left font-medium text-slate-500 whitespace-nowrap">
                Assigned To
              </th>
            )}
            <th className="px-4 py-3 text-left font-medium text-slate-500 whitespace-nowrap w-12" />
          </tr>
        </thead>

        <tbody className="divide-y divide-slate-100">
          {tickets.length === 0 ? (
            <tr>
              <td colSpan={showAssignedCol ? 8 : 7} className="px-4 py-16 text-center text-slate-400 text-sm">
                No tickets match your filters.
              </td>
            </tr>
          ) : (
            tickets.map((ticket) => {
              const assignee = ticket.assigned_to
                ? profilesMap.get(ticket.assigned_to)
                : null;

              return (
                <tr key={ticket.id} className="hover:bg-slate-50 transition-colors">
                  <td className="px-4 py-3 whitespace-nowrap">
                    <span className="font-mono text-xs font-medium text-slate-700">
                      {ticket.id}
                    </span>
                  </td>

                  <td className="px-4 py-3">
                    <p className="font-medium text-slate-900 truncate max-w-45">
                      {ticket.customer_name}
                    </p>
                    <p className="text-xs text-slate-400 truncate max-w-45">
                      {ticket.customer_email}
                    </p>
                  </td>

                  <td className="px-4 py-3 whitespace-nowrap">
                    <span className="text-slate-700">
                      {CATEGORY_LABELS[ticket.category] ??
                        CATEGORY_LABELS[ticket.category?.toLowerCase() as TicketCategory] ??
                        ticket.category}
                    </span>
                  </td>

                  <td className="px-4 py-3 whitespace-nowrap">
                    <UrgencyBadge urgency={ticket.urgency} />
                  </td>

                  <td className="px-4 py-3 whitespace-nowrap">
                    <StatusBadge status={ticket.status} />
                  </td>

                  <td className="px-4 py-3 whitespace-nowrap text-slate-500">
                    {formatDate(ticket.created_at)}
                  </td>

                  {showAssignedCol && (
                    <td className="px-4 py-3 whitespace-nowrap">
                      {assignee ? (
                        <div>
                          {assignee.full_name && (
                            <p className="text-sm text-slate-700 truncate max-w-40">
                              {assignee.full_name}
                            </p>
                          )}
                          <p className="text-xs text-slate-400 truncate max-w-40">
                            {assignee.email}
                          </p>
                        </div>
                      ) : (
                        <span className="text-slate-300">—</span>
                      )}
                    </td>
                  )}

                  <td className="px-4 py-3 whitespace-nowrap">
                    <Link
                      href={`/tickets/${ticket.id}`}
                      className="inline-flex items-center justify-center w-8 h-8 rounded-md text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 transition-colors"
                      title="View ticket"
                    >
                      <Eye className="w-4 h-4" />
                    </Link>
                  </td>
                </tr>
              );
            })
          )}
        </tbody>
      </table>
    </div>
  );
}

function SortIcon({ active, dir }: { active: boolean; dir: "asc" | "desc" }) {
  if (!active)
    return <ChevronsUpDown className="w-3.5 h-3.5 text-slate-300 group-hover:text-slate-500" />;
  return dir === "asc" ? (
    <ChevronUp className="w-3.5 h-3.5 text-indigo-500" />
  ) : (
    <ChevronDown className="w-3.5 h-3.5 text-indigo-500" />
  );
}
