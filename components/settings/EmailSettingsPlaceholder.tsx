import { Mail, Shield, Palette, MailCheck } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const PLANNED_FEATURES = [
  {
    icon: Mail,
    title: "SMTP / Email Provider",
    description:
      "Connect your own SMTP server, SendGrid, Mailgun, or Resend account to control email delivery.",
  },
  {
    icon: Palette,
    title: "Email Template Branding",
    description:
      "Customise the HTML email template that wraps AI responses — add your logo, brand colours, and footer.",
  },
  {
    icon: Shield,
    title: "Domain Authentication (SPF / DKIM)",
    description:
      "Set up SPF, DKIM, and DMARC records to maximise deliverability and prevent emails landing in spam.",
  },
  {
    icon: MailCheck,
    title: "Bounce & Spam Monitoring",
    description:
      "Track email bounces, spam complaints, and delivery rates. Automatic retry logic will use these signals.",
  },
];

export function EmailSettingsPlaceholder() {
  return (
    <div className="space-y-6 max-w-2xl">
      <div className="rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 flex items-start gap-3">
        <Mail className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
        <div>
          <p className="text-sm font-semibold text-amber-900">
            Email Settings — Coming in V2
          </p>
          <p className="text-sm text-amber-700 mt-0.5">
            Email delivery is currently handled automatically by the platform.
            These settings will let you override the provider, customise
            templates, and monitor deliverability from within this dashboard.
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
