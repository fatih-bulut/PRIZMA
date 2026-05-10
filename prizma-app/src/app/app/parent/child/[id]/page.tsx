"use client";

// ============================================================
// PRIZMA — Parent Child Detail
// ============================================================

import React from "react";
import Link from "next/link";
import { ArrowLeft, BookOpen, TrendingUp, Flame, Brain, Star, CheckCircle2, Lightbulb, Clock, BarChart3 } from "lucide-react";
import { motion } from "framer-motion";
import { mockStudents, mockProgress, mockParentSummary } from "@/data/mock-data";

const child = mockStudents[0];
const progress = mockProgress;
const summary = mockParentSummary;
const fadeIn = { hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } };

export default function ChildDetailPage() {
  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div className="flex items-center gap-4">
        <Link href="/app/parent/dashboard" className="p-2 rounded-xl hover:bg-slate-100 text-slate-400 hover:text-slate-600 transition-colors">
          <ArrowLeft className="w-5 h-5" />
        </Link>
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-full bg-gradient-to-br from-purple-500 to-violet-500 flex items-center justify-center">
            <span className="text-white text-lg font-bold">{child.name[0]}</span>
          </div>
          <div>
            <h1 className="text-xl font-bold text-[#0F1729]">{child.name}</h1>
            <p className="text-sm text-slate-400">{child.grade}. sınıf</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { icon: CheckCircle2, label: "Görevler", value: child.completedTasks.toString(), bg: "bg-emerald-50", color: "text-emerald-500" },
          { icon: Flame, label: "Çalışma Serisi", value: `${child.streak} gün`, bg: "bg-orange-50", color: "text-orange-500" },
          { icon: BarChart3, label: "Ortalama", value: `%${progress.averageScore}`, bg: "bg-blue-50", color: "text-blue-500" },
          { icon: Clock, label: "Çalışma", value: `${summary.studyMinutes} dk/hafta`, bg: "bg-purple-50", color: "text-purple-500" },
        ].map((stat, i) => (
          <motion.div key={stat.label} initial="hidden" animate="visible" variants={fadeIn} transition={{ delay: i * 0.1 }} className="p-4 rounded-2xl bg-white border border-slate-100 shadow-sm">
            <div className={`w-10 h-10 ${stat.bg} rounded-xl flex items-center justify-center mb-3`}>
              <stat.icon className={`w-5 h-5 ${stat.color}`} />
            </div>
            <div className="text-xl font-bold text-[#0F1729]">{stat.value}</div>
            <div className="text-xs text-slate-400">{stat.label}</div>
          </motion.div>
        ))}
      </div>

      {/* Subject Progress */}
      <motion.div initial="hidden" animate="visible" variants={fadeIn} transition={{ delay: 0.3 }} className="p-6 rounded-2xl bg-white border border-slate-100 shadow-sm">
        <h2 className="text-base font-bold text-[#0F1729] mb-4">Ders Durumu</h2>
        <div className="space-y-4">
          {progress.subjectBreakdown.map((sub) => (
            <div key={sub.subject}>
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium text-slate-600">{sub.subject}</span>
                <span className="text-sm font-bold text-[#0F1729]">%{sub.score}</span>
              </div>
              <div className="h-2.5 bg-slate-100 rounded-full overflow-hidden">
                <div className="h-full bg-gradient-to-r from-purple-500 to-violet-500 rounded-full" style={{ width: `${sub.score}%` }} />
              </div>
            </div>
          ))}
        </div>
      </motion.div>

      {/* Strengths & Support */}
      <div className="grid md:grid-cols-2 gap-4">
        <div className="p-5 rounded-2xl bg-emerald-50 border border-emerald-100">
          <h3 className="text-sm font-bold text-emerald-800 mb-3">Güçlü Alanlar</h3>
          <div className="flex flex-wrap gap-2">
            {summary.strengths.map((s) => (
              <span key={s} className="px-3 py-1.5 bg-white text-emerald-700 text-xs font-medium rounded-lg border border-emerald-200">{s}</span>
            ))}
          </div>
        </div>
        <div className="p-5 rounded-2xl bg-amber-50 border border-amber-100">
          <h3 className="text-sm font-bold text-amber-800 mb-3">Destek Alanları</h3>
          <div className="flex flex-wrap gap-2">
            {summary.supportAreas.map((s) => (
              <span key={s} className="px-3 py-1.5 bg-white text-amber-700 text-xs font-medium rounded-lg border border-amber-200">{s}</span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
