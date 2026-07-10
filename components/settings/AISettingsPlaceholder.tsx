import { Bot, Cpu, Zap, Globe } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const PLANNED_FEATURES = [
  {
    icon: Bot,
    title: "Gemini Model Selection",
    description:
      "Choose which Gemini model powers your AI responses — from cost-efficient Gemini Flash to high-quality Gemini Pro.",
  },
  {
    icon: Cpu,
    title: "Response Confidence Threshold",
    description:
      "Set the minimum AI confidence score required before a response is sent automatically. Lower = more automation, higher = more accuracy.",
  },
  {
    icon: Zap,
    title: "Auto-Send Rules",
    description:
      "Configure which ticket categories and urgency levels should be auto-sent versus routed to the review queue.",
  },
  {
    icon: Globe,
    title: "Language & Tone",
    description:
      "Control the AI's response language, formality level, and tone to match your brand's voice.",
  },
];

export function AISettingsPlaceholder() {
  return (
    <div className="space-y-6 max-w-2xl">
      <div className="rounded-xl border border-indigo-200 bg-indigo-50 px-4 py-3 flex items-start gap-3">
        <Bot className="w-5 h-5 text-indigo-600 shrink-0 mt-0.5" />
        <div>
          <p className="text-sm font-semibold text-indigo-900">
            AI Settings — Coming in V2
          </p>
          <p className="text-sm text-indigo-700 mt-0.5">
            These settings will control how the AI handles incoming tickets.
            The automation pipeline handles classification, response generation,
            and delivery — these controls will let you fine-tune that behaviour.
          </p>
        </div>
      </div>

      <div className="grid sm:grid-cols-2 gap-4">
        {PLANNED_FEATURES.map((feature) => {
          const Icon = feature.icon;
          return (
            <Card key={feature.title} className="opacity-70">
              <CardContent className="p-4">
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-lg bg-slate-100 flex items-center justify-center shrink-0">
                    <Icon className="w-4 h-4 text-slate-500" />
                  </div>
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <p className="text-sm font-semibold text-slate-800">
                        {feature.title}
                      </p>
                      <Badge variant="default" className="text-[10px] px-1.5 py-0">
                        Soon
                      </Badge>
                    </div>
                    <p className="text-xs text-slate-500 leading-relaxed">
                      {feature.description}
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
