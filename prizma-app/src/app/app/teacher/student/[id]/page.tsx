"use client";

// ============================================================
// PRIZMA — Teacher Student Detail View
// ============================================================

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowLeft, BookOpen, Target, Flame, Brain, TrendingUp, TrendingDown, Minus, Lightbulb, Clock, CheckCircle2 } from "lucide-react";
import { mockStudents, mockProgress, mockAssignments } from "@/data/mock-data";
import { cn } from "@/lib/utils";

const student = mockStudents[0];
const progress = mockProgress;
const fadeIn = { hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } };

export default function TeacherStudentPage() {
  return (
    <div className="max-w-5xl mx-auto space-y-6">
      <div className="flex items-center gap-4">
        <Link href="/app/teacher/dashboard" className="p-2 rounded-xl hover:bg-slate-100 text-slate-400 hover:text-slate-600 transition-colors">
          <ArrowLeft className="w-5 h-5" />
        </Link>
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[#4A6FA5] to-[#6B8FC5] flex items-center justify-center">
            <span className="text-white text-lg font-bold">{student.name[0]}</span>
          </div>
          <div>
            <h1 className="text-xl font-bold text-[#0F1729]">{student.name}</h1>
            <p className="text-sm text-slate-400">{student.grade}. sınıf · Tercih: {student.preferredMode}</p>
          </div>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { icon: BookOpen, label: "Görevler", value: student.completedTasks.toString(), bg: "bg-blue-50", color: "text-blue-500" },
          { icon: Flame, label: "Seri", value: `${student.streak} gün`, bg: "bg-orange-50", color: "text-orange-500" },
          { icon: Brain, label: "XP", value: student.totalXP.toString(), bg: "bg-purple-50", color: "text-purple-500" },
          { icon: Target, label: "Ortalama", value: `%${progress.averageScore}`, bg: "bg-emerald-50", color: "text-emerald-500" },
        ].map((stat, i) => (
          <motion.div key={stat.label} initial="hidden" animate="visible" variants={fadeIn} transition={{ delay: i * 0.1 }} className="p-4 rounded-2xl bg-white border border-slate-100 shadow-sm">
            <div className={`w-10 h-10 ${stat.bg} rounded-xl flex items-center justify-center mb-3`}>
              <stat.icon className={`w-5 h-5 ${stat.color}`} />
            </div>
            <div className="text-2xl font-bold text-[#0F1729]">{stat.value}</div>
            <div className="text-xs text-slate-400">{stat.label}</div>
          </motion.div>
        ))}
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        {/* Subject Progress */}
        <div className="p-6 rounded-2xl bg-white border border-slate-100 shadow-sm">
          <h2 className="text-base font-bold text-[#0F1729] mb-4">Ders Performansı</h2>
          <div className="space-y-4">
            {progress.subjectBreakdown.map((sub) => (
              <div key={sub.subject}>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium text-slate-600">{sub.subject}</span>
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-bold text-[#0F1729]">%{sub.score}</span>
                    {sub.trend === "up" ? <TrendingUp className="w-4 h-4 text-emerald-500" /> :
                     sub.trend === "down" ? <TrendingDown className="w-4 h-4 text-red-500" /> :
                     <Minus className="w-4 h-4 text-slate-400" />}
                  </div>
                </div>
                <div className="h-2.5 bg-slate-100 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-[#4A6FA5] to-[#6B8FC5] rounded-full"
                    style={{ width: `${(sub.completed / sub.total) * 100}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Strengths & Support */}
        <div className="space-y-4">
          <div className="p-5 rounded-2xl bg-emerald-50 border border-emerald-100">
            <h3 className="text-sm font-bold text-emerald-800 mb-3">Güçlü Alanlar</h3>
            <div className="flex flex-wrap gap-2">
              {student.strengths.map((s) => (
                <span key={s} className="px-3 py-1.5 bg-white text-emerald-700 text-xs font-medium rounded-lg border border-emerald-200">{s}</span>
              ))}
            </div>
          </div>
          <div className="p-5 rounded-2xl bg-amber-50 border border-amber-100">
            <h3 className="text-sm font-bold text-amber-800 mb-3">Destek Alanları</h3>
            <div className="flex flex-wrap gap-2">
              {student.supportAreas.map((s) => (
                <span key={s} className="px-3 py-1.5 bg-white text-amber-700 text-xs font-medium rounded-lg border border-amber-200">{s}</span>
              ))}
            </div>
          </div>

          {/* Intervention Note */}
          <div className="p-5 rounded-2xl bg-white border border-slate-100 shadow-sm">
            <h3 className="text-sm font-bold text-[#0F1729] mb-3">📝 Müdahale Notu</h3>
            <textarea
              placeholder="Bu öğrenci hakkında pedagojik notunuzu ekleyin..."
              className="w-full p-3 text-sm border border-slate-200 rounded-xl resize-none h-24 focus:outline-none focus:ring-2 focus:ring-[#4A6FA5]/20 focus:border-[#4A6FA5]"
            />
            <button className="mt-2 px-4 py-2 bg-[#4A6FA5] text-white text-xs font-semibold rounded-lg hover:bg-[#3B5998] transition-colors">
              Notu Kaydet
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
