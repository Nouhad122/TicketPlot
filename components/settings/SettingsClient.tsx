"use client";

import { useState } from "react";
import { User, Bell, Bot, Mail } from "lucide-react";
import { cn } from "@/lib/utils";
import { ProfileSettings } from "./ProfileSettings";
import { NotificationSettings } from "./NotificationSettings";
import { AISettingsPlaceholder } from "./AISettingsPlaceholder";
import { EmailSettingsPlaceholder } from "./EmailSettingsPlaceholder";

type Tab = "profile" | "notifications" | "ai" | "email";

const TABS: { id: Tab; label: string; icon: React.ElementType }[] = [
  { id: "profile", label: "Profile", icon: User },
  { id: "notifications", label: "Notifications", icon: Bell },
  { id: "ai", label: "AI Settings", icon: Bot },
  { id: "email", label: "Email Settings", icon: Mail },
];

export function SettingsClient() {
  const [activeTab, setActiveTab] = useState<Tab>("profile");

  return (
    <div className="flex flex-col md:flex-row gap-6">
      {/* Sidebar nav */}
      <nav className="flex md:flex-col gap-1 md:w-48 shrink-0">
        {TABS.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={cn(
                "flex items-center gap-2.5 rounded-lg px-3 py-2 text-sm font-medium transition-colors text-left w-full",
                isActive
                  ? "bg-indigo-50 text-indigo-700"
                  : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
              )}
            >
              <Icon
                className={cn(
                  "w-4 h-4 shrink-0",
                  isActive ? "text-indigo-600" : "text-slate-400"
                )}
              />
              {tab.label}
            </button>
          );
        })}
      </nav>

      {/* Content */}
      <div className="flex-1 min-w-0">
        <div className="bg-white rounded-xl border border-slate-200 p-6">
          <h2 className="text-base font-semibold text-slate-900 mb-1">
            {TABS.find((t) => t.id === activeTab)?.label}
          </h2>
          <p className="text-xs text-slate-500 mb-6">
            {activeTab === "profile" &&
              "Manage your personal information and account details."}
            {activeTab === "notifications" &&
              "Control how and when TicketPilot notifies you."}
            {activeTab === "ai" &&
              "Configure AI model behaviour and automation rules."}
            {activeTab === "email" &&
              "Set up email delivery and template customisation."}
          </p>

          {activeTab === "profile" && <ProfileSettings />}
          {activeTab === "notifications" && <NotificationSettings />}
          {activeTab === "ai" && <AISettingsPlaceholder />}
          {activeTab === "email" && <EmailSettingsPlaceholder />}
        </div>
      </div>
    </div>
  );
}
