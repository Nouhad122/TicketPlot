"use client";

import { useState, useMemo } from "react";
import { TicketFilters } from "./TicketFilters";
import { TicketTable, type SortField } from "./TicketTable";
import { Pagination } from "./Pagination";
import type { Profile, Ticket, TicketCategory, TicketStatus, TicketUrgency } from "@/types";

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

interface TicketsClientProps {
  tickets: Ticket[];
  profiles: Profile[];
}

export function TicketsClient({ tickets, profiles }: TicketsClientProps) {
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<TicketStatus | "">("");
  const [categoryFilter, setCategoryFilter] = useState<TicketCategory | "">("");
  const [urgencyFilter, setUrgencyFilter] = useState<TicketUrgency | "">("");
  const [assignmentFilter, setAssignmentFilter] = useState<"" | "assigned" | "unassigned">("");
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

  function handleFilterChange<T>(setter: (v: T) => void) {
    return (v: T) => {
      setter(v);
      setPage(1);
    };
  }

  function clearFilters() {
    setSearch("");
    setStatusFilter("");
    setCategoryFilter("");
    setUrgencyFilter("");
    setAssignmentFilter("");
    setPage(1);
  }

  const hasActiveFilters =
    search !== "" ||
    statusFilter !== "" ||
    categoryFilter !== "" ||
    urgencyFilter !== "" ||
    assignmentFilter !== "";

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
      if (urgencyFilter && t.urgency !== urgencyFilter) return false;
      if (assignmentFilter === "assigned" && !t.assigned_to) return false;
      if (assignmentFilter === "unassigned" && !!t.assigned_to) return false;
      return true;
    });
  }, [tickets, search, statusFilter, categoryFilter, urgencyFilter, assignmentFilter]);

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
    <div className="space-y-4">
      <TicketFilters
        search={search}
        onSearchChange={handleFilterChange(setSearch)}
        statusFilter={statusFilter}
        onStatusChange={handleFilterChange(setStatusFilter) as (v: string) => void}
        categoryFilter={categoryFilter}
        onCategoryChange={handleFilterChange(setCategoryFilter) as (v: string) => void}
        urgencyFilter={urgencyFilter}
        onUrgencyChange={handleFilterChange(setUrgencyFilter) as (v: string) => void}
        assignmentFilter={assignmentFilter}
        onAssignmentChange={handleFilterChange(setAssignmentFilter) as (v: string) => void}
        hasActiveFilters={hasActiveFilters}
        onClearFilters={clearFilters}
      />

      <TicketTable
        tickets={paginated}
        profiles={profiles}
        sortField={sortField}
        sortDir={sortDir}
        onSort={handleSort}
      />

      {filtered.length === 0 && (
        <p className="py-4 text-center text-sm text-slate-400">No tickets found.</p>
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
