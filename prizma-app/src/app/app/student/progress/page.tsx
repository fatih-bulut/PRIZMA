"use client";

// ============================================================
// PRIZMA — Student Progress Page
// ============================================================

import React from "react";
import { motion } from "framer-motion";
import { TrendingUp, TrendingDown, Minus, BarChart3, Target, BookOpen, Flame, Award } from "lucide-react";
import { mockProgress, mockStudents } from "@/data/mock-data";

const progress = mockProgress;
const student = mockStudents[0];

const fadeIn = { hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } };

export default function ProgressPage() {
  return (
    <div className="max-w-5xl mx-auto space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-[#0F1729]">İlerleme Durumu</h1>
        <p className="text-sm text-slate-400 mt-1">Öğrenme yolculuğundaki genel durumun</p>
      </div>

      {/* Overview Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { icon: BookOpen, label: "Toplam Görev", value: progress.totalTasks, sub: `${progress.completedTasks} tamamlandı`, color: "text-blue-500", bg: "bg-blue-50" },
          { icon: BarChart3, label: "Genel Ortalama", value: `%${progress.averageScore}`, sub: "Puan ortalaması", color: "text-purple-500", bg: "bg-purple-50" },
          { icon: Flame, label: "Çalışma Serisi", value: `${progress.streak} gün`, sub: "Kesintisiz çalışma", color: "text-orange-500", bg: "bg-orange-50" },
          { icon: Target, label: "Haftalık Hedef", value: `${progress.weeklyCompleted}/${progress.weeklyGoal}`, sub: `%${Math.round((progress.weeklyCompleted/progress.weeklyGoal)*100)} tamamlandı`, color: "text-emerald-500", bg: "bg-emerald-50" },
        ].map((stat, i) => (
          <motion.div
            key={stat.label}
            initial="hidden"
            animate="visible"
            variants={fadeIn}
            transition={{ delay: i * 0.1 }}
            className="p-5 rounded-2xl bg-white border border-slate-100 shadow-sm"
          >
            <div className={`w-10 h-10 ${stat.bg} rounded-xl flex items-center justify-center mb-3`}>
              <stat.icon className={`w-5 h-5 ${stat.color}`} />
            </div>
            <div className="text-2xl font-bold text-[#0F1729]">{stat.value}</div>
            <div className="text-xs text-slate-500 mt-0.5">{stat.label}</div>
            <div className="text-[10px] text-slate-400 mt-1">{stat.sub}</div>
          </motion.div>
        ))}
      </div>

      {/* Subject Breakdown */}
      <motion.div
        initial="hidden"
        animate="visible"
        variants={fadeIn}
        transition={{ delay: 0.3 }}
        className="p-6 rounded-2xl bg-white border border-slate-100 shadow-sm"
      >
        <h2 className="text-lg font-bold text-[#0F1729] mb-6">Ders Bazlı İlerleme</h2>
        <div className="space-y-5">
          {progress.subjectBreakdown.map((sub) => (
            <div key={sub.subject}>
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-3">
                  <span className="text-sm font-semibold text-slate-700">{sub.subject}</span>
                  <span className="text-xs text-slate-400">{sub.completed}/{sub.total} görev</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-sm font-bold text-[#0F1729]">%{sub.score}</span>
                  {sub.trend === "up" ? (
                    <TrendingUp className="w-4 h-4 text-emerald-500" />
                  ) : sub.trend === "down" ? (
                    <TrendingDown className="w-4 h-4 text-red-500" />
                  ) : (
                    <Minus className="w-4 h-4 text-slate-400" />
                  )}
                </div>
              </div>
              <div className="h-3 bg-slate-100 rounded-full overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${(sub.completed / sub.total) * 100}%` }}
                  transition={{ duration: 1, delay: 0.5 }}
                  className="h-full bg-gradient-to-r from-[#4A6FA5] to-[#6B8FC5] rounded-full"
                />
              </div>
            </div>
          ))}
        </div>
      </motion.div>

      {/* Strengths & Support */}
      <div className="grid md:grid-cols-2 gap-6">
        <motion.div
          initial="hidden"
          animate="visible"
          variants={fadeIn}
          transition={{ delay: 0.5 }}
          className="p-6 rounded-2xl bg-emerald-50 border border-emerald-100"
        >
          <div className="flex items-center gap-2 mb-4">
            <Award className="w-5 h-5 text-emerald-600" />
            <h3 className="text-base font-bold text-emerald-800">Güçlü Alanların</h3>
          </div>
          <div className="space-y-2">
            {student.strengths.map((s) => (
              <div key={s} className="flex items-center gap-2 p-3 bg-white rounded-xl">
                <div className="w-2 h-2 rounded-full bg-emerald-400" />
                <span className="text-sm text-emerald-700 font-medium">{s}</span>
              </div>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial="hidden"
          animate="visible"
          variants={fadeIn}
          transition={{ delay: 0.6 }}
          className="p-6 rounded-2xl bg-amber-50 border border-amber-100"
        >
          <div className="flex items-center gap-2 mb-4">
            <Target className="w-5 h-5 text-amber-600" />
            <h3 className="text-base font-bold text-amber-800">Destek Alanların</h3>
          </div>
          <p className="text-xs text-amber-600 mb-3">
            Bu alanlar, biraz daha fazla pratik ve destek ile güçlenebilir.
          </p>
          <div className="space-y-2">
            {student.supportAreas.map((s) => (
              <div key={s} className="flex items-center gap-2 p-3 bg-white rounded-xl">
                <div className="w-2 h-2 rounded-full bg-amber-400" />
                <span className="text-sm text-amber-700 font-medium">{s}</span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
}
