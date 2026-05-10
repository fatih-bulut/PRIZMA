"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { GraduationCap, School, UserRound, UserRoundCheck, X } from "lucide-react";

type AuthMode = "login" | "register";
type AppRole = "ADMIN" | "TEACHER" | "STUDENT" | "PARENT";

type MeResponse = {
  user?: {
    id: string;
    email: string;
    fullName: string;
    role: AppRole;
  };
};

function dashboardByRole(role: AppRole) {
  if (role === "TEACHER") return "/app/teacher/dashboard";
  if (role === "PARENT") return "/app/parent/dashboard";
  return "/app/student/dashboard";
}

export default function AuthPage() {
  const router = useRouter();
  const [authMode, setAuthMode] = useState<AuthMode>("login");
  const [role, setRole] = useState<AppRole>("STUDENT");
  const [email, setEmail] = useState("");
  const [fullName, setFullName] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState<string>("");
  const [error, setError] = useState<string>("");
  const [me, setMe] = useState<MeResponse["user"] | null>(null);

  const roleOptions = useMemo(
    () => [
      { key: "STUDENT" as AppRole, title: "Ogrenci Girisi", icon: School },
      { key: "TEACHER" as AppRole, title: "Ogretmen Girisi", icon: UserRoundCheck },
      { key: "PARENT" as AppRole, title: "Veli Girisi", icon: UserRound },
    ],
    [],
  );

  async function refreshMe() {
    const response = await fetch("/api/auth/me", { method: "GET" });
    if (!response.ok) {
      setMe(null);
      return;
    }

    const data = (await response.json()) as MeResponse;
    setMe(data.user ?? null);
  }

  useEffect(() => {
    void refreshMe();
  }, []);

  async function handleAuthSubmit(event: React.FormEvent) {
    event.preventDefault();
    setError("");
    setMessage("");
    setLoading(true);

    try {
      const url = authMode === "login" ? "/api/auth/login" : "/api/auth/register";
      const payload = authMode === "login" ? { email, password } : { email, fullName, password, role };

      const response = await fetch(url, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const data = (await response.json()) as { error?: string; message?: string; user?: { role: AppRole } };
      if (!response.ok) {
        setError(data.error ?? "Islem basarisiz.");
        return;
      }

      setMessage(data.message ?? "Basarili.");
      await refreshMe();
      router.push(dashboardByRole(data.user?.role ?? role));
    } catch {
      setError("Sunucuya ulasilamadi.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="relative min-h-screen overflow-hidden bg-[#031157]">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_18%_25%,rgba(110,160,255,0.26),transparent_38%),radial-gradient(circle_at_80%_75%,rgba(80,135,255,0.28),transparent_40%),linear-gradient(120deg,#020a39_0%,#031157_48%,#0a2e8d_100%)]" />
      <div className="absolute inset-0 backdrop-blur-[2px]" />

      <section className="relative z-10 mx-auto flex min-h-screen w-full max-w-6xl items-center justify-center px-5 py-10">
        <div className="w-full max-w-[31rem] rounded-[2rem] border border-white/30 bg-[#f4f7ff] p-6 shadow-[0_25px_80px_rgba(5,15,65,0.45)] sm:p-8">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-[2rem] font-black tracking-wide text-[#0b2f8a]">PRIZMA</p>
              <p className="mt-1 text-sm font-semibold text-[#121826]">Milli Egitim Bakanligi</p>
              <p className="text-xs text-[#546079]">Bireysel Ogrenme Platformu</p>
            </div>
            <button
              type="button"
              aria-label="Kapat"
              onClick={() => router.push("/")}
              className="rounded-full p-1.5 text-[#4b556b] transition hover:bg-white/80"
            >
              <X className="size-5" />
            </button>
          </div>

          <div className="mt-6 space-y-3">
            {roleOptions.map((item) => {
              const Icon = item.icon;
              const active = role === item.key;
              return (
                <button
                  key={item.key}
                  type="button"
                  onClick={() => setRole(item.key)}
                  className={`flex w-full items-center gap-3 rounded-2xl border px-4 py-3 text-left transition ${
                    active
                      ? "border-[#1a4ac8] bg-white text-[#0a2e8d] shadow-[0_8px_20px_rgba(15,39,120,0.12)]"
                      : "border-[#d9e2f4] bg-white/70 text-[#202939] hover:bg-white"
                  }`}
                >
                  <span
                    className={`inline-flex size-7 items-center justify-center rounded-full ${
                      active ? "bg-[#e7efff] text-[#1a4ac8]" : "bg-[#eef2fb] text-[#8493b6]"
                    }`}
                  >
                    <Icon className="size-4" />
                  </span>
                  <span className="text-base font-semibold">{item.title}</span>
                </button>
              );
            })}

            <div className="flex items-center gap-3 rounded-2xl border border-[#d9e2f4] bg-white/70 px-4 py-3 text-left text-[#a1acc6]">
              <span className="inline-flex size-7 items-center justify-center rounded-full bg-[#eef2fb]">
                <GraduationCap className="size-4" />
              </span>
              <span className="text-base font-semibold">Mezun Girisi (yakinda)</span>
            </div>
          </div>

          <div className="mt-6 rounded-2xl border border-[#dce5f7] bg-white p-4">
            <div className="mb-4 grid grid-cols-2 gap-2 rounded-xl bg-[#eef3ff] p-1">
              <button
                type="button"
                onClick={() => setAuthMode("login")}
                className={`rounded-lg px-3 py-2 text-sm font-bold transition ${
                  authMode === "login" ? "bg-white text-[#0b2f8a]" : "text-[#6d7892]"
                }`}
              >
                Giris Yap
              </button>
              <button
                type="button"
                onClick={() => setAuthMode("register")}
                className={`rounded-lg px-3 py-2 text-sm font-bold transition ${
                  authMode === "register" ? "bg-white text-[#0b2f8a]" : "text-[#6d7892]"
                }`}
              >
                Hesap Olustur
              </button>
            </div>

            <form className="space-y-3" onSubmit={handleAuthSubmit}>
              {authMode === "register" && (
                <input
                  className="w-full rounded-xl border border-[#d9e2f4] bg-white px-4 py-3 text-sm text-[#121826] outline-none placeholder:text-[#8e99b3] focus:border-[#1a4ac8]"
                  placeholder="Ad Soyad"
                  value={fullName}
                  onChange={(event) => setFullName(event.target.value)}
                  required
                />
              )}
              <input
                className="w-full rounded-xl border border-[#d9e2f4] bg-white px-4 py-3 text-sm text-[#121826] outline-none placeholder:text-[#8e99b3] focus:border-[#1a4ac8]"
                placeholder="E-posta"
                type="email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                required
              />
              <input
                className="w-full rounded-xl border border-[#d9e2f4] bg-white px-4 py-3 text-sm text-[#121826] outline-none placeholder:text-[#8e99b3] focus:border-[#1a4ac8]"
                placeholder="Sifre"
                type="password"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                required
              />
              <button
                className="w-full rounded-xl bg-[#0b2f8a] px-4 py-3 text-sm font-bold text-white transition hover:bg-[#0f3ca8] disabled:cursor-not-allowed disabled:opacity-60"
                disabled={loading}
              >
                {loading ? "Isleniyor..." : authMode === "login" ? "Giris Yap" : "Hesap Olustur"}
              </button>
            </form>

            {error && <p className="mt-3 rounded-lg bg-[#ffe9ec] px-3 py-2 text-sm font-semibold text-[#ac2440]">{error}</p>}
            {message && <p className="mt-3 rounded-lg bg-[#e8f9f0] px-3 py-2 text-sm font-semibold text-[#156f44]">{message}</p>}

            {me?.id && (
              <div className="mt-4 flex items-center justify-between gap-2 rounded-xl border border-[#dce5f7] bg-[#f7f9ff] px-3 py-2">
                <p className="text-xs font-semibold text-[#44506a]">{me.fullName} ile giris yapildi</p>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    className="rounded-lg bg-[#0b2f8a] px-3 py-1.5 text-xs font-bold text-white"
                    onClick={() => router.push(dashboardByRole(me.role))}
                  >
                    Panele Git
                  </button>
                  <button
                    type="button"
                    className="rounded-lg border border-[#cad6f0] px-3 py-1.5 text-xs font-bold text-[#45506a]"
                    onClick={async () => {
                      await fetch("/api/auth/logout", { method: "POST" });
                      setMe(null);
                    }}
                  >
                    Cikis
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>
    </main>
  );
}