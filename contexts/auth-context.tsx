"use client";

import { createContext, useContext } from "react";
import type { User } from "@supabase/supabase-js";
import type { Profile, UserRole } from "@/types";

interface AuthContextValue {
  currentUser: User;
  currentProfile: Profile;
  role: UserRole;
  isAdmin: boolean;
  isAgent: boolean;
}

const AuthContext = createContext<AuthContextValue | null>(null);

interface AuthProviderProps {
  children: React.ReactNode;
  user: User;
  profile: Profile;
}

export function AuthProvider({ children, user, profile }: AuthProviderProps) {
  const value: AuthContextValue = {
    currentUser: user,
    currentProfile: profile,
    role: profile.role,
    isAdmin: profile.role === "admin",
    isAgent: profile.role === "agent",
  };
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be called inside <AuthProvider>");
  return ctx;
}
