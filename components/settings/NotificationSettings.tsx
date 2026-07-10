"use client";

import { useState } from "react";
import { Check, Loader2 } from "lucide-react";
import { Switch } from "@/components/ui/switch";
import { Button } from "@/components/ui/button";

interface NotifPref {
  id: string;
  label: string;
  description: string;
  defaultOn: boolean;
}

const EMAIL_PREFS: NotifPref[] = [
  {
    id: "new_ticket",
    label: "New ticket received",
    description: "Get notified when a new ticket enters the system.",
    defaultOn: true,
  },
  {
    id: "review_required",
    label: "Review queue activity",
    description: "Get notified when a ticket is flagged for human review.",
    defaultOn: true,
  },
  {
    id: "ticket_failed",
    label: "Ticket delivery failed",
    description: "Get notified when AI response delivery fails.",
    defaultOn: true,
  },
  {
    id: "weekly_digest",
    label: "Weekly summary digest",
    description: "Receive a weekly report of ticket volume and performance.",
    defaultOn: false,
  },
];

const SYSTEM_PREFS: NotifPref[] = [
  {
    id: "browser_notifs",
    label: "Browser notifications",
    description: "Show desktop notifications while using the dashboard.",
    defaultOn: false,
  },
  {
    id: "sound_alerts",
    label: "Sound alerts",
    description: "Play a sound when a high-urgency ticket is received.",
    defaultOn: false,
  },
];

export function NotificationSettings() {
  const [emailPrefs, setEmailPrefs] = useState<Record<string, boolean>>(
    Object.fromEntries(EMAIL_PREFS.map((p) => [p.id, p.defaultOn]))
  );
  const [systemPrefs, setSystemPrefs] = useState<Record<string, boolean>>(
    Object.fromEntries(SYSTEM_PREFS.map((p) => [p.id, p.defaultOn]))
  );
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);

  async function handleSave() {
    setSaving(true);
    await new Promise((r) => setTimeout(r, 700));
    setSaving(false);
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  }

  function PrefRow({
    pref,
    checked,
    onChange,
  }: {
    pref: NotifPref;
    checked: boolean;
    onChange: (v: boolean) => void;
  }) {
    return (
      <div className="flex items-center justify-between gap-4 py-3 border-b border-slate-50 last:border-0">
        <div>
          <p className="text-sm font-medium text-slate-900">{pref.label}</p>
          <p className="text-xs text-slate-500 mt-0.5">{pref.description}</p>
        </div>
        <Switch checked={checked} onCheckedChange={onChange} />
      </div>
    );
  }

  return (
    <div className="space-y-8 max-w-lg">
      {/* Email */}
      <div>
        <h3 className="text-sm font-semibold text-slate-900 mb-1">
          Email notifications
        </h3>
        <p className="text-xs text-slate-500 mb-4">
          Choose which events send an email to {" "}
          <span className="font-medium">admin@ticketpilot.com</span>.
        </p>
        <div className="rounded-xl border border-slate-200 bg-white px-4 divide-y divide-slate-50">
          {EMAIL_PREFS.map((pref) => (
            <PrefRow
              key={pref.id}
              pref={pref}
              checked={emailPrefs[pref.id]}
              onChange={(v) =>
                setEmailPrefs((prev) => ({ ...prev, [pref.id]: v }))
              }
            />
          ))}
        </div>
      </div>

      {/* System */}
      <div>
        <h3 className="text-sm font-semibold text-slate-900 mb-1">
          System notifications
        </h3>
        <p className="text-xs text-slate-500 mb-4">
          Control in-dashboard alerts and sounds.
        </p>
        <div className="rounded-xl border border-slate-200 bg-white px-4 divide-y divide-slate-50">
          {SYSTEM_PREFS.map((pref) => (
            <PrefRow
              key={pref.id}
              pref={pref}
              checked={systemPrefs[pref.id]}
              onChange={(v) =>
                setSystemPrefs((prev) => ({ ...prev, [pref.id]: v }))
              }
            />
          ))}
        </div>
      </div>

      <Button onClick={handleSave} disabled={saving || saved} className="w-full sm:w-auto">
        {saving ? (
          <>
            <Loader2 className="w-4 h-4 animate-spin" />
            Saving…
          </>
        ) : saved ? (
          <>
            <Check className="w-4 h-4" />
            Saved
          </>
        ) : (
          "Save preferences"
        )}
      </Button>
    </div>
  );
}
