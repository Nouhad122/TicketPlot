"use client";

import { useState } from "react";
import { Check, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { useAuth } from "@/contexts/auth-context";

export function ProfileSettings() {
  const { currentProfile } = useAuth();

  const displayName = currentProfile.full_name ?? currentProfile.email.split("@")[0];

  const displayInitials =
    displayName
      .split(" ")
      .map((n) => n[0])
      .join("")
      .slice(0, 2)
      .toUpperCase() || currentProfile.email[0]?.toUpperCase() || "?";

  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);

  async function handleSave() {
    setSaving(true);
    await new Promise((r) => setTimeout(r, 800));
    setSaving(false);
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  }

  return (
    <div className="space-y-8">
      {/* Avatar section */}
      <div className="flex items-center gap-5">
        <div className="w-16 h-16 rounded-full bg-indigo-100 flex items-center justify-center text-xl font-bold text-indigo-700 shrink-0">
          {displayInitials}
        </div>
        <div>
          <p className="text-sm font-semibold text-slate-900">{displayName}</p>
          <p className="text-xs text-slate-500 mt-0.5">{currentProfile.email}</p>
          <div className="mt-1.5">
            <Badge variant="indigo" className="text-xs capitalize">
              {currentProfile.role}
            </Badge>
          </div>
        </div>
      </div>

      {/* Profile form */}
      <form onSubmit={(e) => { e.preventDefault(); void handleSave(); }} className="space-y-5 max-w-md">
        <div className="space-y-1.5">
          <Label htmlFor="name">Full name</Label>
          <Input
            id="name"
            defaultValue={currentProfile.full_name ?? ""}
            placeholder="Your full name"
          />
        </div>

        <div className="space-y-1.5">
          <Label htmlFor="email">Email address</Label>
          <Input
            id="email"
            type="email"
            defaultValue={currentProfile.email}
            placeholder="you@company.com"
          />
        </div>

        <div className="space-y-1.5">
          <Label htmlFor="role">Role</Label>
          <Input
            id="role"
            value={currentProfile.role}
            disabled
            className="capitalize"
          />
          <p className="text-xs text-slate-400">
            Role changes require admin approval.
          </p>
        </div>

        <Button type="submit" disabled={saving || saved} className="w-full sm:w-auto">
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
            "Save changes"
          )}
        </Button>
      </form>

      {/* Password section */}
      <div className="border-t border-slate-100 pt-6 max-w-md">
        <h3 className="text-sm font-semibold text-slate-900 mb-1">Password</h3>
        <p className="text-sm text-slate-500 mb-4">
          Update your password to keep your account secure.
        </p>
        <Button variant="outline" size="sm">
          Change password
        </Button>
      </div>
    </div>
  );
}
