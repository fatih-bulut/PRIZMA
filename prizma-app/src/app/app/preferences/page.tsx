"use client";

// ============================================================
// PRIZMA — Preferences Page (detailed settings)
// ============================================================

import React, { useState } from "react";
import { motion } from "framer-motion";
import { Settings, User, Globe, Bell, Shield, Type, Accessibility, Layout, Monitor, Palette } from "lucide-react";
import { AdaptiveMode, ADAPTIVE_MODE_INFO } from "@/types";
import { cn } from "@/lib/utils";

const fadeIn = { hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } };

export default function PreferencesPage() {
  const [selectedMode, setSelectedMode] = useState<AdaptiveMode>("standard");
  const [lang, setLang] = useState("tr");
  const [theme, setTheme] = useState("light");
  const [notifications, setNotifications] = useState(true);
  const [fontSize, setFontSize] = useState(2);
  const [reduceMotion, setReduceMotion] = useState(false);

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-[#0F1729]">Tercihler</h1>
        <p className="text-sm text-slate-400 mt-1">Tüm uygulama ayarlarını buradan yönet</p>
      </div>

      {/* Profile */}
      <motion.div initial="hidden" animate="visible" variants={fadeIn} className="p-6 rounded-2xl bg-white border border-slate-100 shadow-sm">
        <div className="flex items-center gap-2 mb-4">
          <User className="w-5 h-5 text-[#4A6FA5]" />
          <h2 className="text-base font-bold text-[#0F1729]">Profil</h2>
        </div>
        <div className="grid gap-4">
          <div>
            <label className="text-xs text-slate-500 mb-1.5 block">Ad Soyad</label>
            <input type="text" defaultValue="Elif Yılmaz" className="w-full px-4 py-2.5 text-sm border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#4A6FA5]/20 focus:border-[#4A6FA5]" />
          </div>
          <div>
            <label className="text-xs text-slate-500 mb-1.5 block">E-posta</label>
            <input type="email" defaultValue="elif@prizma.app" className="w-full px-4 py-2.5 text-sm border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#4A6FA5]/20 focus:border-[#4A6FA5]" />
          </div>
        </div>
      </motion.div>

      {/* Language */}
      <motion.div initial="hidden" animate="visible" variants={fadeIn} transition={{ delay: 0.1 }} className="p-6 rounded-2xl bg-white border border-slate-100 shadow-sm">
        <div className="flex items-center gap-2 mb-4">
          <Globe className="w-5 h-5 text-[#4A6FA5]" />
          <h2 className="text-base font-bold text-[#0F1729]">Dil</h2>
        </div>
        <div className="flex gap-3">
          {[
            { value: "tr", label: "Türkçe" },
            { value: "en", label: "English" },
          ].map((l) => (
            <button
              key={l.value}
              onClick={() => setLang(l.value)}
              className={cn(
                "px-5 py-2.5 rounded-xl border-2 text-sm font-medium transition-all",
                lang === l.value ? "border-[#4A6FA5] bg-[#4A6FA5]/5 text-[#4A6FA5]" : "border-slate-200 text-slate-500"
              )}
            >
              {l.label}
            </button>
          ))}
        </div>
      </motion.div>

      {/* Adaptive Mode */}
      <motion.div initial="hidden" animate="visible" variants={fadeIn} transition={{ delay: 0.2 }} className="p-6 rounded-2xl bg-white border border-slate-100 shadow-sm">
        <div className="flex items-center gap-2 mb-4">
          <Layout className="w-5 h-5 text-[#4A6FA5]" />
          <h2 className="text-base font-bold text-[#0F1729]">Arayüz Modu</h2>
        </div>
        <div className="grid sm:grid-cols-2 gap-3">
          {(Object.entries(ADAPTIVE_MODE_INFO) as [AdaptiveMode, typeof ADAPTIVE_MODE_INFO[AdaptiveMode]][]).map(([mode, info]) => (
            <button
              key={mode}
              onClick={() => setSelectedMode(mode)}
              className={cn(
                "p-4 rounded-xl border-2 text-left transition-all",
                selectedMode === mode ? "border-[#4A6FA5] bg-[#4A6FA5]/5" : "border-slate-200 hover:border-slate-300"
              )}
            >
              <div className="text-sm font-semibold text-[#0F1729] mb-1">{info.label}</div>
              <p className="text-xs text-slate-400">{info.description}</p>
            </button>
          ))}
        </div>
      </motion.div>

      {/* Appearance */}
      <motion.div initial="hidden" animate="visible" variants={fadeIn} transition={{ delay: 0.3 }} className="p-6 rounded-2xl bg-white border border-slate-100 shadow-sm">
        <div className="flex items-center gap-2 mb-4">
          <Palette className="w-5 h-5 text-[#4A6FA5]" />
          <h2 className="text-base font-bold text-[#0F1729]">Görünüm</h2>
        </div>
        <div className="space-y-4">
          <div>
            <label className="text-sm text-slate-600 font-medium mb-2 block">Tema</label>
            <div className="flex gap-3">
              {[
                { value: "light", label: "Açık" },
                { value: "dark", label: "Koyu" },
                { value: "system", label: "Sistem" },
              ].map((t) => (
                <button
                  key={t.value}
                  onClick={() => setTheme(t.value)}
                  className={cn(
                    "px-4 py-2 rounded-xl border-2 text-sm font-medium transition-all",
                    theme === t.value ? "border-[#4A6FA5] bg-[#4A6FA5]/5 text-[#4A6FA5]" : "border-slate-200 text-slate-500"
                  )}
                >
                  {t.label}
                </button>
              ))}
            </div>
          </div>

          <div>
            <div className="flex items-center justify-between mb-2">
              <label className="text-sm text-slate-600 font-medium">Yazı Boyutu</label>
              <span className="text-xs text-slate-400">{["XS", "S", "M", "L", "XL"][fontSize]}</span>
            </div>
            <input type="range" min={0} max={4} value={fontSize} onChange={(e) => setFontSize(Number(e.target.value))} className="w-full accent-[#4A6FA5]" />
          </div>

          <div className="flex items-center justify-between p-3 rounded-xl bg-slate-50">
            <div>
              <div className="text-sm font-medium text-slate-700">Hareketi Azalt</div>
              <p className="text-[10px] text-slate-400">Animasyonları kapatır</p>
            </div>
            <button
              onClick={() => setReduceMotion(!reduceMotion)}
              className={cn("relative w-12 h-6 rounded-full transition-colors", reduceMotion ? "bg-[#4A6FA5]" : "bg-slate-300")}
            >
              <div className={cn("absolute top-0.5 w-5 h-5 rounded-full bg-white shadow transition-all", reduceMotion ? "left-[26px]" : "left-0.5")} />
            </button>
          </div>
        </div>
      </motion.div>

      {/* Notifications */}
      <motion.div initial="hidden" animate="visible" variants={fadeIn} transition={{ delay: 0.4 }} className="p-6 rounded-2xl bg-white border border-slate-100 shadow-sm">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Bell className="w-5 h-5 text-[#4A6FA5]" />
            <h2 className="text-base font-bold text-[#0F1729]">Bildirimler</h2>
          </div>
          <button
            onClick={() => setNotifications(!notifications)}
            className={cn("relative w-12 h-6 rounded-full transition-colors", notifications ? "bg-[#4A6FA5]" : "bg-slate-300")}
          >
            <div className={cn("absolute top-0.5 w-5 h-5 rounded-full bg-white shadow transition-all", notifications ? "left-[26px]" : "left-0.5")} />
          </button>
        </div>
      </motion.div>

      {/* Save */}
      <div className="flex justify-end">
        <button className="px-8 py-3 bg-[#4A6FA5] text-white font-semibold rounded-xl hover:bg-[#3B5998] transition-colors shadow-lg shadow-blue-500/20">
          Değişiklikleri Kaydet
        </button>
      </div>
    </div>
  );
}
