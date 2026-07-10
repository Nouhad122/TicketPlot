"use client";

import { useState } from "react";
import { Loader2, UserCheck } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useAuth } from "@/contexts/auth-context";
import { adminAssignTicketAction } from "@/app/actions/admin";
import type { Profile } from "@/types";

interface AdminAssignSectionProps {
  ticketId: string;
  agents: Profile[];
  currentAssignedTo?: string | null;
}

export function AdminAssignSection({
  ticketId,
  agents,
  currentAssignedTo,
}: AdminAssignSectionProps) {
  const { isAdmin } = useAuth();
  const [selectedAgentId, setSelectedAgentId] = useState("");
  const [loading, setLoading] = useState(false);

  if (!isAdmin) return null;

  const availableAgents = agents.filter((a) => a.id !== currentAssignedTo);

  async function handleAssign() {
    if (!selectedAgentId) return;
    setLoading(true);
    const result = await adminAssignTicketAction(ticketId, selectedAgentId);
    setLoading(false);

    if (result.success) {
      toast.success("Ticket assigned to agent.");
      setSelectedAgentId("");
    } else {
      toast.error(result.error ?? "Failed to assign ticket.");
    }
  }

  return (
    <Card>
      <CardHeader className="pb-3">
        <CardTitle className="text-base">Assign to Agent</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="flex items-center gap-3">
          <select
            value={selectedAgentId}
            onChange={(e) => setSelectedAgentId(e.target.value)}
            disabled={loading}
            className="h-9 flex-1 rounded-lg border border-slate-200 bg-white px-3 text-sm text-slate-700 shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 disabled:opacity-50 cursor-pointer"
          >
            <option value="">Select an agent…</option>
            {availableAgents.map((agent) => (
              <option key={agent.id} value={agent.id}>
                {agent.full_name
                  ? `${agent.full_name} (${agent.email})`
                  : agent.email}
              </option>
            ))}
          </select>

          <Button
            size="sm"
            onClick={handleAssign}
            disabled={!selectedAgentId || loading}
          >
            {loading ? (
              <Loader2 className="w-4 h-4 animate-spin" />
            ) : (
              <UserCheck className="w-4 h-4" />
            )}
            Assign
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
