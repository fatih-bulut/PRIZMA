"use client";

import { useEffect, useState } from "react";

type AppRole = "ADMIN" | "TEACHER" | "STUDENT" | "PARENT";

type CurrentUser = {
  id: string;
  fullName: string;
  email: string;
  role: AppRole;
};

export function useCurrentUser() {
  const [user, setUser] = useState<CurrentUser | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;

    const run = async () => {
      try {
        const response = await fetch("/api/auth/me", { method: "GET" });
        if (!response.ok) {
          if (active) setUser(null);
          return;
        }

        const data = (await response.json()) as { user?: CurrentUser };
        if (active) {
          setUser(data.user ?? null);
        }
      } catch {
        if (active) setUser(null);
      } finally {
        if (active) setLoading(false);
      }
    };

    void run();

    return () => {
      active = false;
    };
  }, []);

  return { user, loading };
}
