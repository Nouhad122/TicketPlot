import { redirect } from "next/navigation";
import { createServerClient } from "@/lib/supabase-server";
import { Sidebar } from "@/components/layout/Sidebar";
import { AuthProvider } from "@/contexts/auth-context";
import type { Profile } from "@/types";

export default async function AppLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const supabase = await createServerClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) redirect("/login");

  const { data: profileData } = await supabase
    .from("profiles")
    .select("id, email, full_name, role")
    .eq("id", user.id)
    .single();

  // Fallback in case the DB trigger hasn't fired yet for this user
  const profile: Profile = profileData ?? {
    id: user.id,
    email: user.email ?? "",
    full_name: null,
    role: "agent",
  };

  return (
    <AuthProvider user={user} profile={profile}>
      <div className="flex min-h-screen">
        <Sidebar />
        <div className="flex flex-1 flex-col pl-64">
          <main className="flex-1 overflow-y-auto">{children}</main>
        </div>
      </div>
    </AuthProvider>
  );
}
