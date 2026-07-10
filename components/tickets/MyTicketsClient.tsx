"use client";

import { useState, useMemo } from "react";
import { MyTicketsFilters } from "./MyTicketsFilters";
import { TicketTable, type SortField } from "./TicketTable";
import { Pagination } from "./Pagination";
import type { Ticket, TicketCategory, TicketStatus } from "@/types";

const PAGE_SIZE = 10;

const URGENCY_ORDER: Record<string, number> = { high: 0, medium: 1, low: 2 };
const STATUS_ORDER: Record<string, number> = {
  failed: 0,
  awaiting_review: 1,
  assigned: 2,
  retrying: 3,
  processing: 4,
  ready_to_send: 5,
  sent: 6,
  closed: 7,
};

interface MyTicketsClientProps {
  tickets: Ticket[];
}

export function MyTicketsClient({ tickets }: MyTicketsClientProps) {
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<TicketStatus | "">("");
  const [categoryFilter, setCategoryFilter] = useState<TicketCategory | "">("");
  const [sortField, setSortField] = useState<SortField>("created_at");
  const [sortDir, setSortDir] = useState<"asc" | "desc">("desc");
  const [page, setPage] = useState(1);

  function handleSort(field: SortField) {
    if (field === sortField) {
      setSortDir((d) => (d === "asc" ? "desc" : "asc"));
    } else {
      setSortField(field);
      setSortDir("asc");
    }
    setPage(1);
  }

  function clearFilters() {
    setSearch("");
    setStatusFilter("");
    setCategoryFilter("");
    setPage(1);
  }

  const hasActiveFilters = search !== "" || statusFilter !== "" || categoryFilter !== "";

  const filtered = useMemo(() => {
    const q = search.toLowerCase();
    return tickets.filter((t) => {
      if (
        q &&
        !t.customer_name.toLowerCase().includes(q) &&
        !t.customer_email.toLowerCase().includes(q) &&
        !t.subject.toLowerCase().includes(q) &&
        !t.id.toLowerCase().includes(q)
      )
        return false;
      if (statusFilter && t.status !== statusFilter) return false;
      if (categoryFilter && t.category !== categoryFilter) return false;
      return true;
    });
  }, [tickets, search, statusFilter, categoryFilter]);

  const sorted = useMemo(() => {
    return [...filtered].sort((a, b) => {
      let cmp = 0;
      switch (sortField) {
        case "id":
          cmp = a.id.localeCompare(b.id);
          break;
        case "customer_name":
          cmp = a.customer_name.localeCompare(b.customer_name);
          break;
        case "category":
          cmp = a.category.localeCompare(b.category);
          break;
        case "urgency":
          cmp = URGENCY_ORDER[a.urgency] - URGENCY_ORDER[b.urgency];
          break;
        case "status":
          cmp = STATUS_ORDER[a.status] - STATUS_ORDER[b.status];
          break;
        case "created_at":
          cmp = new Date(a.created_at).getTime() - new Date(b.created_at).getTime();
          break;
      }
      return sortDir === "asc" ? cmp : -cmp;
    });
  }, [filtered, sortField, sortDir]);

  const paginated = useMemo(
    () => sorted.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE),
    [sorted, page]
  );

  return (
    <div className="space-y-5">
      <MyTicketsFilters
        search={search}
        onSearchChange={(v) => { setSearch(v); setPage(1); }}
        statusFilter={statusFilter}
        onStatusChange={(v) => { setStatusFilter(v); setPage(1); }}
        categoryFilter={categoryFilter}
        onCategoryChange={(v) => { setCategoryFilter(v); setPage(1); }}
        hasActiveFilters={hasActiveFilters}
        onClearFilters={clearFilters}
      />

      {filtered.length === 0 ? (
        <div className="rounded-xl border border-slate-200 bg-white py-16 text-center">
          <p className="text-sm text-slate-400">No tickets found.</p>
        </div>
      ) : (
        <TicketTable
          tickets={paginated}
          sortField={sortField}
          sortDir={sortDir}
          onSort={handleSort}
        />
      )}

      <Pagination
        page={page}
        pageSize={PAGE_SIZE}
        total={filtered.length}
        onPageChange={setPage}
      />
    </div>
  );
}
