import { type LucideIcon } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";

interface KpiCardProps {
  title: string;
  value: number | string;
  icon: LucideIcon;
  description?: string;
  trend?: {
    value: number;
    positive: boolean;
  };
  accentClass?: string;
  iconBgClass?: string;
}

export function KpiCard({
  title,
  value,
  icon: Icon,
  description,
  trend,
  accentClass = "text-slate-900",
  iconBgClass = "bg-slate-100",
}: KpiCardProps) {
  return (
    <Card className="hover:shadow-md transition-shadow duration-200">
      <CardContent className="p-6">
        <div className="flex items-start justify-between">
          <div className="space-y-1">
            <p className="text-sm font-medium text-slate-500">{title}</p>
            <p className={cn("text-3xl font-bold tracking-tight", accentClass)}>
              {value}
            </p>
            {description && (
              <p className="text-xs text-slate-400">{description}</p>
            )}
          </div>
          <div className={cn("rounded-lg p-2.5", iconBgClass)}>
            <Icon className="w-5 h-5" />
          </div>
        </div>
        {trend && (
          <div className="mt-4 flex items-center gap-1.5">
            <span
              className={cn(
                "text-xs font-medium",
                trend.positive ? "text-emerald-600" : "text-red-500"
              )}
            >
              {trend.positive ? "+" : ""}
              {trend.value}%
            </span>
            <span className="text-xs text-slate-400">vs last 7 days</span>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
