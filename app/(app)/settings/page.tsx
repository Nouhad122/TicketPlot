import type { Metadata } from "next";
import { Navbar } from "@/components/layout/Navbar";
import { SettingsClient } from "@/components/settings/SettingsClient";

export const metadata: Metadata = { title: "Settings — TicketPilot" };

export default function SettingsPage() {
  return (
    <div>
      <Navbar title="Settings" />
      <div className="p-6">
        <SettingsClient />
      </div>
    </div>
  );
}
