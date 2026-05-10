"use client";

import { useRouter } from "next/navigation";
import { useEffect } from "react";
type AppRole = "ADMIN" | "TEACHER" | "STUDENT" | "PARENT";

function dashboardByRole(role: AppRole) {
  if (role === "TEACHER") return "/app/teacher/dashboard";
  if (role === "PARENT") return "/app/parent/dashboard";
  return "/app/student/dashboard";
}

export default function AppPage() {
  const router = useRouter();

  useEffect(() => {
    let active = true;

    const run = async () => {
      try {
        const response = await fetch("/api/auth/me", { method: "GET" });
        if (!response.ok) {
          if (active) router.replace("/auth");
          return;
        }

        const data = (await response.json()) as { user?: { role: AppRole } };
        const role = data.user?.role;
        if (active && role) {
          router.replace(dashboardByRole(role));
        } else if (active) {
          router.replace("/auth");
        }
      } catch {
        if (active) router.replace("/auth");
      }
    };

    void run();

    return () => {
      active = false;
    };
  }, [router]);

  return (
    <div className="flex items-center justify-center h-64">
      <div className="text-center">
        <div className="w-8 h-8 mx-auto mb-4 border-2 border-[#4A6FA5] border-t-transparent rounded-full animate-spin" />
        <p className="text-sm text-slate-500">Yönlendiriliyorsunuz...</p>
      </div>
    </div>
  );
}
