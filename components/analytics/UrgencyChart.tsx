"use client";

import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import type { UrgencyStat } from "@/types";

const URGENCY_COLORS: Record<string, string> = {
  high: "#ef4444",
  medium: "#f59e0b",
  low: "#94a3b8",
};

interface TooltipPayload {
  active?: boolean;
  payload?: Array<{ name: string; value: number }>;
}

function CustomTooltip({ active, payload }: TooltipPayload) {
  if (!active || !payload?.length) return null;
  return (
    <div className="rounded-lg border border-slate-200 bg-white shadow-lg px-3 py-2 text-xs">
      <p className="font-semibold text-slate-700">{payload[0].name}</p>
      <p className="text-slate-500 mt-0.5">
        {payload[0].value} ticket{payload[0].value !== 1 ? "s" : ""}
      </p>
    </div>
  );
}

interface UrgencyChartProps {
  data: UrgencyStat[];
}

export function UrgencyChart({ data }: UrgencyChartProps) {
  const total = data.reduce((s, d) => s + d.count, 0);

  return (
    <div className="flex items-center gap-6">
      {/* Donut */}
      <div className="relative shrink-0 w-40 h-40">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={data}
              cx="50%"
              cy="50%"
              innerRadius={52}
              outerRadius={72}
              dataKey="count"
              nameKey="label"
              paddingAngle={3}
              strokeWidth={0}
            >
              {data.map((entry) => (
                <Cell
                  key={entry.urgency}
                  fill={URGENCY_COLORS[entry.urgency] ?? "#94a3b8"}
                />
              ))}
            </Pie>
            <Tooltip content={<CustomTooltip />} />
          </PieChart>
        </ResponsiveContainer>
        {/* Centre label */}
        <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
          <span className="text-2xl font-bold text-slate-900">{total}</span>
          <span className="text-xs text-slate-400">tickets</span>
        </div>
      </div>

      {/* Legend */}
      <div className="space-y-3">
        {data.map((entry) => {
          const pct = total > 0 ? Math.round((entry.count / total) * 100) : 0;
          return (
            <div key={entry.urgency} className="flex items-center gap-2.5">
              <span
                className="h-2.5 w-2.5 rounded-full shrink-0"
                style={{ backgroundColor: URGENCY_COLORS[entry.urgency] }}
              />
              <span className="text-sm text-slate-600 w-16">{entry.label}</span>
              <span className="text-sm font-semibold text-slate-900">
                {entry.count}
              </span>
              <span className="text-xs text-slate-400">{pct}%</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
