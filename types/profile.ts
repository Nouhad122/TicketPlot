export type UserRole = "admin" | "agent";

export interface Profile {
  id: string;
  email: string;
  full_name: string | null;
  role: UserRole;
}
