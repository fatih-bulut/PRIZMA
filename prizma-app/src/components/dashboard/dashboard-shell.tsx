"use client";

// ============================================================
// PRIZMA — Dashboard Shell (Sidebar + Topbar layout)
// Shared layout for all /app/* routes
// ============================================================

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { useCurrentUser } from "@/lib/use-current-user";
import { AdaptiveModeProvider, useAdaptiveMode } from "@/features/adaptive-ui/adaptive-mode-context";
import { ADAPTIVE_MODE_INFO, AdaptiveMode } from "@/types";
import {
  LayoutDashboard,
  BookOpen,
  BarChart3,
  Settings,
  Users,
  GraduationCap,
  ClipboardList,
  User,
  HeartHandshake,
  ChevronLeft,
  ChevronRight,
  Bell,
  Search,
  Menu,
  X,
  Target,
  Moon,
  Compass,
  Layout as LayoutIcon,
  Palette,
  LogOut,
  ChevronDown,
} from "lucide-react";

// Navigation items per role
const studentNav = [
  { href: "/app/student/dashboard", label: "Panel", icon: LayoutDashboard },
  { href: "/app/student/task/task3", label: "Görevler", icon: BookOpen },
  { href: "/app/student/progress", label: "İlerleme", icon: BarChart3 },
  { href: "/app/student/settings", label: "Ayarlar", icon: Settings },
];

const teacherNav = [
  { href: "/app/teacher/dashboard", label: "Panel", icon: LayoutDashboard },
  { href: "/app/teacher/class/c1", label: "Sınıflar", icon: Users },
  { href: "/app/teacher/assignments", label: "Ödevler", icon: ClipboardList },
  { href: "/app/teacher/student/s1", label: "Öğrenciler", icon: GraduationCap },
];

const parentNav = [
  { href: "/app/parent/dashboard", label: "Panel", icon: LayoutDashboard },
  { href: "/app/parent/child/s1", label: "Çocuğum", icon: HeartHandshake },
];

const utilityNav = [
  { href: "/app/onboarding", label: "Başlangıç", icon: Compass },
  { href: "/app/preferences", label: "Tercihler", icon: Settings },
  { href: "/app/design-system", label: "Tasarım", icon: Palette },
];

const modeIcons: Record<AdaptiveMode, React.ElementType> = {
  standard: LayoutIcon,
  focus: Target,
  "reading-ease": BookOpen,
  "low-stimulation": Moon,
  guided: Compass,
};

function DashboardShellInner({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [modeDropdownOpen, setModeDropdownOpen] = useState(false);
  const { mode, setMode, modeInfo, getModeClasses } = useAdaptiveMode();
  const { user } = useCurrentUser();

  // Detect active role from path
  const activeRole = pathname.includes("/teacher")
    ? "teacher"
    : pathname.includes("/parent")
    ? "parent"
    : "student";

  const navItems =
    activeRole === "teacher"
      ? teacherNav
      : activeRole === "parent"
      ? parentNav
      : studentNav;

  const roleName =
    activeRole === "teacher"
      ? "Öğretmen"
      : activeRole === "parent"
      ? "Veli"
      : "Öğrenci";

  const fallbackUserName =
    activeRole === "teacher"
      ? "Ogretmen"
      : activeRole === "parent"
      ? "Veli"
      : "Ogrenci";

  const userName = user?.fullName || fallbackUserName;

  const ModeIcon = modeIcons[mode];

  return (
    <div className={`min-h-screen bg-[#F8FAFC] ${getModeClasses()}`}>
      {/* Sidebar — Desktop */}
      <aside
        className={cn(
          "fixed top-0 left-0 bottom-0 z-40 bg-white border-r border-slate-200 transition-all duration-300 hidden lg:flex flex-col",
          sidebarCollapsed ? "w-[72px]" : "w-[260px]"
        )}
      >
        {/* Logo */}
        <div className={cn("flex items-center h-16 border-b border-slate-100 px-4", sidebarCollapsed && "justify-center")}>
          <Link href="/" className="flex items-center gap-2.5">
            <div className="relative w-8 h-8 shrink-0">
              <Image src="/logo.png" alt="PRIZMA" fill className="object-contain" />
            </div>
            {!sidebarCollapsed && (
              <span className="text-lg font-bold text-[#0F1729] tracking-tight">PRIZMA</span>
            )}
          </Link>
        </div>

        {/* Role Badge */}
        {!sidebarCollapsed && (
          <div className="px-4 py-3">
            <div className="px-3 py-2 rounded-lg bg-[#4A6FA5]/5 border border-[#4A6FA5]/10">
              <div className="text-xs font-semibold text-[#4A6FA5]">{roleName} Paneli</div>
            </div>
          </div>
        )}

        {/* Nav Items */}
        <nav className="flex-1 py-3 px-3 space-y-1 overflow-y-auto" aria-label="Yan menü">
          {navItems.map((item) => {
            const isActive = pathname === item.href || pathname.startsWith(item.href + "/");
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-200",
                  isActive
                    ? "bg-[#4A6FA5]/10 text-[#4A6FA5]"
                    : "text-slate-500 hover:text-[#0F1729] hover:bg-slate-50",
                  sidebarCollapsed && "justify-center px-2"
                )}
                title={sidebarCollapsed ? item.label : undefined}
              >
                <item.icon className={cn("w-5 h-5 shrink-0", isActive && "text-[#4A6FA5]")} />
                {!sidebarCollapsed && item.label}
              </Link>
            );
          })}

          {/* Divider */}
          <div className="my-3 border-t border-slate-100" />

          {/* Utility Nav */}
          {utilityNav.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-200",
                  isActive
                    ? "bg-[#4A6FA5]/10 text-[#4A6FA5]"
                    : "text-slate-400 hover:text-slate-600 hover:bg-slate-50",
                  sidebarCollapsed && "justify-center px-2"
                )}
                title={sidebarCollapsed ? item.label : undefined}
              >
                <item.icon className="w-5 h-5 shrink-0" />
                {!sidebarCollapsed && item.label}
              </Link>
            );
          })}
        </nav>

        {/* Collapse Toggle */}
        <div className="p-3 border-t border-slate-100">
          <button
            onClick={() => setSidebarCollapsed(!sidebarCollapsed)}
            className="w-full flex items-center justify-center gap-2 px-3 py-2 rounded-lg text-slate-400 hover:text-slate-600 hover:bg-slate-50 transition-colors text-sm"
            aria-label={sidebarCollapsed ? "Menüyü genişlet" : "Menüyü daralt"}
          >
            {sidebarCollapsed ? (
              <ChevronRight className="w-4 h-4" />
            ) : (
              <>
                <ChevronLeft className="w-4 h-4" />
                <span>Daralt</span>
              </>
            )}
          </button>
        </div>
      </aside>

      {/* Mobile Sidebar */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div className="absolute inset-0 bg-black/50" onClick={() => setMobileMenuOpen(false)} />
          <div className="absolute left-0 top-0 bottom-0 w-[280px] bg-white shadow-xl overflow-y-auto">
            <div className="flex items-center justify-between h-16 px-4 border-b border-slate-100">
              <Link href="/" className="flex items-center gap-2.5">
                <div className="relative w-8 h-8">
                  <Image src="/logo.png" alt="PRIZMA" fill className="object-contain" />
                </div>
                <span className="text-lg font-bold text-[#0F1729]">PRIZMA</span>
              </Link>
              <button onClick={() => setMobileMenuOpen(false)} className="p-1.5 rounded-lg hover:bg-slate-100" aria-label="Menüyü kapat">
                <X className="w-5 h-5 text-slate-400" />
              </button>
            </div>
            <nav className="p-3 space-y-1" aria-label="Mobil menü">
              {navItems.map((item) => {
                const isActive = pathname === item.href || pathname.startsWith(item.href + "/");
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className={cn(
                      "flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-colors",
                      isActive ? "bg-[#4A6FA5]/10 text-[#4A6FA5]" : "text-slate-500 hover:bg-slate-50"
                    )}
                  >
                    <item.icon className="w-5 h-5" />
                    {item.label}
                  </Link>
                );
              })}
            </nav>
          </div>
        </div>
      )}

      {/* Main Area */}
      <div
        className={cn(
          "transition-all duration-300",
          sidebarCollapsed ? "lg:ml-[72px]" : "lg:ml-[260px]"
        )}
      >
        {/* Topbar */}
        <header className="sticky top-0 z-30 h-16 bg-white/80 backdrop-blur-xl border-b border-slate-200/50 flex items-center px-4 lg:px-6 gap-4">
          {/* Mobile menu toggle */}
          <button
            onClick={() => setMobileMenuOpen(true)}
            className="lg:hidden p-2 rounded-lg hover:bg-slate-100 text-slate-500"
            aria-label="Menüyü aç"
          >
            <Menu className="w-5 h-5" />
          </button>

          {/* Search */}
          <div className="hidden md:flex flex-1 max-w-md">
            <div className="relative w-full">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
              <input
                type="text"
                placeholder="Ara..."
                className="w-full pl-10 pr-4 py-2 text-sm bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#4A6FA5]/20 focus:border-[#4A6FA5] transition-all"
              />
            </div>
          </div>

          <div className="flex-1 md:hidden" />

          {/* Right Side */}
          <div className="flex items-center gap-2">
            {/* Adaptive Mode Switcher */}
            <div className="relative">
              <button
                onClick={() => setModeDropdownOpen(!modeDropdownOpen)}
                className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-slate-50 border border-slate-200 text-xs font-medium text-slate-600 hover:bg-slate-100 transition-colors"
                aria-label="Arayüz modunu değiştir"
              >
                <ModeIcon className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">{modeInfo.label}</span>
                <ChevronDown className="w-3 h-3 text-slate-400" />
              </button>

              {modeDropdownOpen && (
                <>
                  <div className="fixed inset-0 z-10" onClick={() => setModeDropdownOpen(false)} />
                  <div className="absolute right-0 top-full mt-2 w-72 bg-white rounded-xl shadow-xl border border-slate-200 overflow-hidden z-20">
                    <div className="p-3 border-b border-slate-100">
                      <p className="text-xs font-semibold text-slate-800">Arayüz Modu</p>
                      <p className="text-[10px] text-slate-400 mt-0.5">
                        Tercihine göre arayüzü özelleştir
                      </p>
                    </div>
                    <div className="p-2 space-y-0.5">
                      {(Object.keys(ADAPTIVE_MODE_INFO) as AdaptiveMode[]).map((m) => {
                        const info = ADAPTIVE_MODE_INFO[m];
                        const Icon = modeIcons[m];
                        return (
                          <button
                            key={m}
                            onClick={() => {
                              setMode(m);
                              setModeDropdownOpen(false);
                            }}
                            className={cn(
                              "w-full flex items-start gap-3 p-3 rounded-lg text-left transition-colors",
                              mode === m ? "bg-[#4A6FA5]/5 border border-[#4A6FA5]/20" : "hover:bg-slate-50"
                            )}
                          >
                            <Icon className={cn("w-4 h-4 mt-0.5 shrink-0", mode === m ? "text-[#4A6FA5]" : "text-slate-400")} />
                            <div>
                              <div className={cn("text-xs font-semibold", mode === m ? "text-[#4A6FA5]" : "text-slate-700")}>
                                {info.label}
                              </div>
                              <div className="text-[10px] text-slate-400 mt-0.5 leading-snug">
                                {info.description}
                              </div>
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </>
              )}
            </div>

            {/* Notifications */}
            <button className="relative p-2 rounded-lg hover:bg-slate-100 text-slate-500 transition-colors" aria-label="Bildirimler">
              <Bell className="w-5 h-5" />
              <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full" />
            </button>

            {/* User */}
            <div className="flex items-center gap-2 pl-2 ml-1 border-l border-slate-200">
              <div className="w-8 h-8 rounded-full bg-gradient-to-br from-[#4A6FA5] to-[#6B8FC5] flex items-center justify-center">
                <span className="text-white text-xs font-bold">{userName[0]}</span>
              </div>
              <div className="hidden sm:block">
                <div className="text-xs font-semibold text-slate-800">{userName}</div>
                <div className="text-[10px] text-slate-400">{roleName}</div>
              </div>
            </div>
          </div>
        </header>

        {/* Mode Info Banner */}
        {mode !== "standard" && (
          <div className="px-4 lg:px-6 py-2 bg-[#4A6FA5]/5 border-b border-[#4A6FA5]/10">
            <div className="flex items-center gap-2">
              <ModeIcon className="w-3.5 h-3.5 text-[#4A6FA5]" />
              <p className="text-xs text-[#4A6FA5]">{modeInfo.description}</p>
            </div>
          </div>
        )}

        {/* Content */}
        <main className="p-4 lg:p-6 main-content">{children}</main>
      </div>
    </div>
  );
}

export default function DashboardShell({ children }: { children: React.ReactNode }) {
  return (
    <AdaptiveModeProvider>
      <DashboardShellInner>{children}</DashboardShellInner>
    </AdaptiveModeProvider>
  );
}
