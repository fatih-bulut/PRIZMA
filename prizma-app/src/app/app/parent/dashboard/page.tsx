"use client";

// ============================================================
// PRIZMA — Parent Dashboard (MEBİ Redesign)
// ============================================================

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  HeartHandshake,
  BookOpen,
  Clock,
  TrendingUp,
  CheckCircle2,
  Shield,
  Star,
  ArrowRight,
  MessageCircle,
  Lightbulb,
  Calendar,
  Sparkles,
  Target,
} from "lucide-react";
import { mockParent, mockParentSummary } from "@/data/mock-data";
import { useCurrentUser } from "@/lib/use-current-user";
import { cn } from "@/lib/utils";

const parent = mockParent;
const summary = mockParentSummary;
const fadeIn = { hidden: { opacity: 0, y: 15 }, visible: { opacity: 1, y: 0 } };

export default function ParentDashboard() {
  const { user } = useCurrentUser();
  const parentName = user?.fullName || parent.name;

  return (
    <div className="max-w-[1400px] mx-auto space-y-10 py-8 px-4 md:px-8 text-left">
      {/* MEBI Style Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div className="text-left">
          <h1 className="text-4xl md:text-5xl font-black text-slate-900 tracking-tight mb-3">
            Hoş geldin, {parentName} 💜
          </h1>
          <p className="text-lg text-slate-500 font-medium">
            <span className="text-purple-600 font-black">{summary.childName}</span> için hazırlanan haftalık gelişim özeti.
          </p>
        </div>
        
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-3 px-6 py-4 rounded-[1.5rem] bg-white border border-slate-100 shadow-sm">
            <TrendingUp className="w-6 h-6 text-purple-500" />
            <div>
              <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">İLERLEME</p>
              <p className="text-xl font-black text-slate-900 leading-none">%{parent.children[0].recentProgress}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {[
          { icon: CheckCircle2, label: "Tamamlanan Görev", value: summary.completedTasks, color: "text-emerald-600", bg: "bg-emerald-50/50" },
          { icon: Clock, label: "Çalışma Süresi", value: `${summary.studyMinutes} dk`, color: "text-blue-600", bg: "bg-blue-50/50" },
          { icon: Star, label: "Güçlü Alanlar", value: summary.strengths.length, color: "text-purple-600", bg: "bg-purple-50/50" },
          { icon: HeartHandshake, label: "Destek Önerisi", value: summary.suggestedActions.length, color: "text-rose-600", bg: "bg-rose-50/50" },
        ].map((stat, i) => (
          <motion.div
            key={stat.label}
            initial="hidden"
            animate="visible"
            variants={fadeIn}
            transition={{ delay: i * 0.1 }}
            className="p-6 rounded-[2rem] bg-white border border-slate-100 shadow-[0_4px_20px_rgba(0,0,0,0.03)] hover:shadow-xl hover:shadow-purple-500/5 transition-all duration-300"
          >
            <div className={`w-12 h-12 ${stat.bg} rounded-2xl flex items-center justify-center mb-4`}>
              <stat.icon className={`w-6 h-6 ${stat.color}`} />
            </div>
            <div className="text-3xl font-black text-slate-900 leading-none mb-2">{stat.value}</div>
            <div className="text-sm text-slate-500 font-bold uppercase tracking-wide">{stat.label}</div>
          </motion.div>
        ))}
      </div>

      <div className="grid lg:grid-cols-3 gap-10">
        {/* Main Feed */}
        <div className="lg:col-span-2 space-y-8">
          <div className="flex items-center gap-2 border-b border-slate-100 pb-4">
            <Calendar className="w-5 h-5 text-purple-600" />
            <h2 className="text-xl font-black text-slate-900 uppercase tracking-tight">Haftalık Analiz</h2>
          </div>
          
          <motion.div 
            initial="hidden" 
            animate="visible" 
            variants={fadeIn} 
            transition={{ delay: 0.2 }} 
            className="p-8 rounded-[2.5rem] bg-white border border-slate-100 shadow-sm leading-relaxed"
          >
            <p className="text-lg text-slate-600 font-medium italic">"{summary.weekSummary}"</p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-6">
            <motion.div initial="hidden" animate="visible" variants={fadeIn} transition={{ delay: 0.3 }} className="p-8 rounded-[2.5rem] bg-emerald-50/50 border border-emerald-100">
              <h3 className="text-lg font-black text-emerald-900 mb-6 flex items-center gap-2">
                <CheckCircle2 className="w-6 h-6" /> Gelişen Yetkinlikler
              </h3>
              <div className="space-y-3">
                {summary.strengths.map((s) => (
                  <div key={s} className="flex items-center gap-3 p-4 bg-white rounded-2xl shadow-sm border border-emerald-50">
                    <span className="w-2 h-2 bg-emerald-500 rounded-full" />
                    <span className="text-sm font-bold text-slate-700">{s}</span>
                  </div>
                ))}
              </div>
            </motion.div>

            <motion.div initial="hidden" animate="visible" variants={fadeIn} transition={{ delay: 0.4 }} className="p-8 rounded-[2.5rem] bg-amber-50/50 border border-amber-100">
              <h3 className="text-lg font-black text-amber-900 mb-6 flex items-center gap-2">
                <Target className="w-6 h-6" /> Odaklanılması Gerekenler
              </h3>
              <div className="space-y-3">
                {summary.supportAreas.map((s) => (
                  <div key={s} className="flex items-center gap-3 p-4 bg-white rounded-2xl shadow-sm border border-amber-50">
                    <span className="w-2 h-2 bg-amber-500 rounded-full" />
                    <span className="text-sm font-bold text-slate-700">{s}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Teacher Communications */}
          <div className="space-y-4">
            <div className="flex items-center gap-2 border-b border-slate-100 pb-4">
              <MessageCircle className="w-5 h-5 text-blue-600" />
              <h2 className="text-xl font-black text-slate-900 uppercase tracking-tight">Öğretmen Mesajları</h2>
            </div>
            
            <div className="grid gap-4">
              {summary.teacherNotes.map((note) => (
                <div key={note.id} className={cn(
                  "p-6 rounded-[2rem] border transition-all",
                  note.type === "positive" ? "bg-white border-emerald-100" : "bg-white border-blue-100"
                )}>
                  <div className="flex justify-between items-center mb-3">
                    <span className={cn(
                      "text-[10px] px-3 py-1 rounded-full font-black uppercase tracking-widest",
                      note.type === "positive" ? "bg-emerald-100 text-emerald-700" : "bg-blue-100 text-blue-700"
                    )}>
                      {note.type === "positive" ? "MOTİVASYON" : "GELİŞİM ÖNERİSİ"}
                    </span>
                    <span className="text-xs font-bold text-slate-400 uppercase">{note.date}</span>
                  </div>
                  <p className="text-slate-600 font-medium">{note.content}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Child Quick Access */}
          <div className="p-8 rounded-[2.5rem] bg-white border border-slate-100 shadow-sm transition-all group hover:border-purple-200">
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-purple-500 to-indigo-600 flex items-center justify-center text-white text-xl font-black shadow-lg shadow-purple-500/20">
                {summary.childName[0]}
              </div>
              <div className="flex-1">
                <h4 className="text-lg font-black text-slate-900">{summary.childName}</h4>
                <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mt-0.5">8. Sınıf Öğrencisi</p>
              </div>
            </div>
            <Link href={`/app/parent/child/${summary.childId}`} className="mt-8 w-full flex items-center justify-center gap-2 py-4 rounded-2xl bg-slate-50 text-slate-600 font-black text-sm hover:bg-purple-50 hover:text-purple-600 transition-all">
              TÜM ÖĞRENCİ VERİLERİ <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          {/* Action Recommendations */}
          <div className="p-8 rounded-[2.5rem] bg-indigo-900 text-white relative overflow-hidden shadow-xl shadow-indigo-900/20">
            <div className="absolute -right-4 -bottom-4 w-32 h-32 bg-white/5 rounded-full blur-2xl" />
            <div className="relative z-10">
              <div className="w-12 h-12 rounded-2xl bg-white/10 backdrop-blur-md flex items-center justify-center mb-6">
                <HeartHandshake className="w-6 h-6 text-rose-400" />
              </div>
              <h3 className="text-xl font-black mb-4">Ebeveyn Yol Haritası</h3>
              <div className="space-y-4">
                {summary.suggestedActions.map((action, i) => (
                  <div key={i} className="flex gap-3 text-sm font-medium text-indigo-100 leading-relaxed bg-white/5 p-4 rounded-2xl border border-white/10">
                    <Sparkles className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                    {action}
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Trust Disclosure */}
          <div className="p-6 rounded-[2rem] bg-slate-50 border border-slate-200 border-dashed">
            <div className="flex items-center gap-2 mb-4">
              <Shield className="w-4 h-4 text-emerald-500" />
              <h3 className="text-sm font-black text-slate-900 uppercase tracking-tight">Gizlilik Sözü</h3>
            </div>
            <p className="text-[11px] text-slate-500 font-medium leading-relaxed">
              PRIZMA, verilerin etik kullanımı konusunda en yüksek standartları benimser. 
              Paneliniz, pedagojik rehberlik sunmak için tasarlanmıştır, gözetim amacıyla kullanılamaz.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
