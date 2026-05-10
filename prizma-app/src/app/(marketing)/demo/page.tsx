"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Play, ArrowRight, GraduationCap, Users, HeartHandshake, Target, BookOpen, Moon, Compass, Layout, Lightbulb, CheckCircle2, ChevronRight, Brain, MessageCircle, BarChart3, Shield } from "lucide-react";
import { AdaptiveMode, ADAPTIVE_MODE_INFO } from "@/types";
import { cn } from "@/lib/utils";

type DemoTab = "modes" | "hints" | "roles";

const fadeIn = { hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } };

const modeIcons: Record<AdaptiveMode, React.ElementType> = { standard: Layout, focus: Target, "reading-ease": BookOpen, "low-stimulation": Moon, guided: Compass };

export default function DemoPage() {
  const [activeTab, setActiveTab] = useState<DemoTab>("modes");
  const [selectedMode, setSelectedMode] = useState<AdaptiveMode>("standard");
  const [hintLevel, setHintLevel] = useState(0);

  const tabs = [
    { id: "modes" as DemoTab, label: "Adaptif Modlar", icon: Layout },
    { id: "hints" as DemoTab, label: "Sokratik İpuçları", icon: Brain },
    { id: "roles" as DemoTab, label: "Rol Panelleri", icon: Users },
  ];

  const hints = [
    { level: 1, text: "\"Paydaları eşitlemen gerektiğini hatırla.\"" },
    { level: 2, text: "\"Paydaların EKOK'unu bul. 3 ve 5 için EKOK = 15.\"" },
    { level: 3, text: "\"2/5 = 6/15 ve 1/3 = 5/15 olur. Şimdi topla.\"" },
    { level: 4, text: "\"6/15 + 5/15 = 11/15. Doğru cevap!\"" },
  ];

  return (
    <main>
      <section className="relative pt-32 pb-20 gradient-bg-hero overflow-hidden">
        <div className="absolute inset-0 grid-pattern opacity-30" />
        <div className="container-custom relative text-center">
          <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-white mb-6">
            İnteraktif Demo
          </motion.h1>
          <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="text-lg text-white/60 max-w-2xl mx-auto">
            PRIZMA&apos;nın temel özelliklerini interaktif olarak deneyimleyin.
          </motion.p>
        </div>
        <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-white to-transparent" />
      </section>

      <section className="section-padding">
        <div className="container-custom max-w-4xl">
          {/* Tab Selector */}
          <div className="flex gap-2 mb-8 p-1 bg-slate-100 rounded-xl">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={cn(
                  "flex-1 flex items-center justify-center gap-2 px-4 py-3 rounded-lg text-sm font-medium transition-all",
                  activeTab === tab.id ? "bg-white text-[#0F1729] shadow-sm" : "text-slate-500 hover:text-slate-700"
                )}
              >
                <tab.icon className="w-4 h-4" />
                <span className="hidden sm:inline">{tab.label}</span>
              </button>
            ))}
          </div>

          <AnimatePresence mode="wait">
            {/* Modes Demo */}
            {activeTab === "modes" && (
              <motion.div key="modes" initial="hidden" animate="visible" exit={{ opacity: 0 }} variants={fadeIn} className="space-y-6">
                <h2 className="text-2xl font-bold text-[#0F1729]">Adaptif Arayüz Modları</h2>
                <p className="text-sm text-slate-500">Farklı modları seçerek arayüz değişimlerini gözlemleyin.</p>
                <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
                  {(Object.keys(ADAPTIVE_MODE_INFO) as AdaptiveMode[]).map((m) => {
                    const Icon = modeIcons[m];
                    return (
                      <button
                        key={m}
                        onClick={() => setSelectedMode(m)}
                        className={cn(
                          "p-4 rounded-xl border-2 text-center transition-all",
                          selectedMode === m ? "border-[#4A6FA5] bg-[#4A6FA5]/5" : "border-slate-200 hover:border-slate-300"
                        )}
                      >
                        <Icon className={cn("w-6 h-6 mx-auto mb-2", selectedMode === m ? "text-[#4A6FA5]" : "text-slate-400")} />
                        <div className="text-xs font-semibold text-slate-700">{ADAPTIVE_MODE_INFO[m].label}</div>
                      </button>
                    );
                  })}
                </div>
                <div className="p-6 rounded-2xl bg-[#4A6FA5]/5 border border-[#4A6FA5]/20">
                  <div className="flex items-center gap-2 mb-2">
                    {React.createElement(modeIcons[selectedMode], { className: "w-5 h-5 text-[#4A6FA5]" })}
                    <h3 className="font-bold text-[#0F1729]">{ADAPTIVE_MODE_INFO[selectedMode].label} Modu</h3>
                  </div>
                  <p className="text-sm text-slate-600">{ADAPTIVE_MODE_INFO[selectedMode].description}</p>
                </div>
              </motion.div>
            )}

            {/* Hints Demo */}
            {activeTab === "hints" && (
              <motion.div key="hints" initial="hidden" animate="visible" exit={{ opacity: 0 }} variants={fadeIn} className="space-y-6">
                <h2 className="text-2xl font-bold text-[#0F1729]">Sokratik İpucu Akışı</h2>
                <p className="text-sm text-slate-500">Soru: 2/5 + 1/3 = ? — Her ipucu seni biraz daha yaklaştırır.</p>
                <div className="space-y-3">
                  {hints.map((hint, i) => (
                    <div
                      key={hint.level}
                      className={cn(
                        "p-4 rounded-xl border transition-all",
                        i < hintLevel ? "bg-white border-slate-200" : "bg-slate-50 border-slate-100 opacity-50"
                      )}
                    >
                      <div className="flex items-center gap-3">
                        <div className={cn(
                          "w-8 h-8 rounded-lg flex items-center justify-center text-white text-sm font-bold",
                          i === 0 ? "bg-blue-500" : i === 1 ? "bg-amber-500" : i === 2 ? "bg-emerald-500" : "bg-purple-500"
                        )}>
                          {hint.level}
                        </div>
                        <p className={cn("text-sm", i < hintLevel ? "text-slate-700" : "text-slate-400 italic")}>
                          {i < hintLevel ? hint.text : "İpucu henüz açılmadı..."}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
                <button
                  onClick={() => hintLevel < 4 && setHintLevel(hintLevel + 1)}
                  disabled={hintLevel >= 4}
                  className={cn(
                    "flex items-center gap-2 px-6 py-3 font-semibold text-sm rounded-xl transition-all",
                    hintLevel < 4 ? "bg-amber-500 text-white hover:bg-amber-600" : "bg-slate-200 text-slate-400 cursor-not-allowed"
                  )}
                >
                  <Lightbulb className="w-4 h-4" />
                  {hintLevel < 4 ? "İpucu Al" : "Tüm İpuçları Açıldı"}
                </button>
                {hintLevel > 0 && (
                  <button onClick={() => setHintLevel(0)} className="text-xs text-slate-400 hover:text-slate-600 underline ml-3">
                    Sıfırla
                  </button>
                )}
              </motion.div>
            )}

            {/* Roles Demo */}
            {activeTab === "roles" && (
              <motion.div key="roles" initial="hidden" animate="visible" exit={{ opacity: 0 }} variants={fadeIn} className="space-y-6">
                <h2 className="text-2xl font-bold text-[#0F1729]">Rol Panellerini Deneyin</h2>
                <p className="text-sm text-slate-500">Her rol için ayrı tasarlanmış panelleri keşfedin.</p>
                <div className="grid md:grid-cols-3 gap-4">
                  {[
                    { icon: GraduationCap, label: "Öğrenci Paneli", href: "/app/student/dashboard", color: "from-blue-500 to-cyan-500", desc: "Görevler, ipuçları, ilerleme" },
                    { icon: Users, label: "Öğretmen Paneli", href: "/app/teacher/dashboard", color: "from-emerald-500 to-teal-500", desc: "İçgörüler, sınıf yönetimi" },
                    { icon: HeartHandshake, label: "Veli Paneli", href: "/app/parent/dashboard", color: "from-purple-500 to-violet-500", desc: "Özet, öğretmen notları" },
                  ].map((r) => (
                    <Link
                      key={r.label}
                      href={r.href}
                      className="group p-6 rounded-2xl bg-white border border-slate-100 shadow-sm hover:shadow-lg transition-all text-center"
                    >
                      <div className={`w-14 h-14 mx-auto rounded-2xl bg-gradient-to-br ${r.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                        <r.icon className="w-7 h-7 text-white" />
                      </div>
                      <h3 className="text-base font-bold text-[#0F1729] mb-1">{r.label}</h3>
                      <p className="text-xs text-slate-400 mb-4">{r.desc}</p>
                      <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#4A6FA5]">
                        Panele Git <ArrowRight className="w-3 h-3" />
                      </span>
                    </Link>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </section>
    </main>
  );
}
