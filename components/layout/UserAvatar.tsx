"use client";

import { useEffect, useState } from "react";
import type { User } from "@supabase/supabase-js";
import { createBrowserClient } from "@/lib/supabase";

export function UserAvatar() {
  const [initial, setInitial] = useState("?");

  useEffect(() => {
    const supabase = createBrowserClient();
    supabase.auth.getUser().then((res: { data: { user: User | null } }) => {
      const u = res.data.user;
      if (u?.email) {
        setInitial(u.email[0].toUpperCase());
      }
    });
  }, []);

  return (
    <div className="w-8 h-8 rounded-full bg-indigo-100 flex items-center justify-center">
      <span className="text-indigo-700 text-xs font-semibold">{initial}</span>
    </div>
  );
}
