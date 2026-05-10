"use client";

// ============================================================
// PRIZMA — Student Dashboard (MEBİ Redesign)
// ============================================================

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  BookOpen,
  Brain,
  TrendingUp,
  Target,
  Flame,
  ArrowRight,
  CheckCircle2,
  Clock,
  Lightbulb,
  Star,
  Zap,
  BarChart3,
  Calendar,
  LayoutGrid
} from "lucide-react";
import { mockStudents, mockAssignments, mockProgress } from "@/data/mock-data";
import { useCurrentUser } from "@/lib/use-current-user";

const student = mockStudents[0];
const progress = mockProgress;

const fadeIn = {
  hidden: { opacity: 0, y: 15 },
  visible: { opacity: 1, y: 0 },
};

export default function StudentDashboard() {
  const { user } = useCurrentUser();
  const activeName = user?.fullName?.split(" ")[0] || student.name.split(" ")[0];

  return (
    <div className="max-w-[1400px] mx-auto space-y-10 py-8 px-4 md:px-8">
      {/* MEBI Style Header: Left Aligned, Clean */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div className="text-left">
          <h1 className="text-4xl md:text-5xl font-black text-slate-900 tracking-tight mb-3">
            Hoş geldin, {activeName} 🚀
          </h1>
          <p className="text-lg text-slate-500 font-medium max-w-2xl">
            Bugün yeni zirvelere ulaşma vakti. Mevcut hedefin: <span className="text-blue-600 font-bold">{student.currentGoal}</span>
          </p>
        </div>
        
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-3 px-6 py-4 rounded-[1.5rem] bg-white border border-slate-100 shadow-sm">
            <Flame className="w-6 h-6 text-orange-500" />
            <div>
              <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">GÜNLÜK SERİ</p>
              <p className="text-xl font-black text-slate-900 leading-none">{student.streak} Gün</p>
            </div>
          </div>
          <div className="flex items-center gap-3 px-6 py-4 rounded-[1.5rem] bg-blue-600 shadow-lg shadow-blue-500/20">
            <Star className="w-6 h-6 text-white" />
            <div>
              <p className="text-[10px] text-white/70 font-bold uppercase tracking-wider">TOPLAM XP</p>
              <p className="text-xl font-black text-white leading-none">{student.totalXP}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Stats Cards - Reimagined for MEBİ */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {[
          { icon: BookOpen, label: "Tamamlanan Görev", value: student.completedTasks, color: "text-blue-600", bg: "bg-blue-50/50" },
          { icon: Target, label: "Haftalık Hedef", value: `${progress.weeklyCompleted}/${progress.weeklyGoal}`, color: "text-emerald-600", bg: "bg-emerald-50/50" },
          { icon: BarChart3, label: "Başarı Ortalaması", value: `%${progress.averageScore}`, color: "text-purple-600", bg: "bg-purple-50/50" },
          { icon: Brain, label: "Kullanılan İpucu", value: "23", color: "text-amber-600", bg: "bg-amber-50/50" },
        ].map((stat, i) => (
          <motion.div
            key={stat.label}
            initial="hidden"
            animate="visible"
            variants={fadeIn}
            transition={{ delay: i * 0.1 }}
            className="p-6 rounded-[2rem] bg-white border border-slate-100 shadow-[0_4px_20px_rgba(0,0,0,0.03)] hover:shadow-xl hover:shadow-blue-500/5 transition-all duration-300"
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
          <div className="flex items-center justify-between border-b border-slate-100 pb-4">
            <div className="flex items-center gap-2">
              <LayoutGrid className="w-5 h-5 text-blue-600" />
              <h2 className="text-xl font-black text-slate-900 uppercase tracking-tight">Aktif Öğrenme Yolculuğu</h2>
            </div>
            <Link href="/app/student/tasks" className="text-sm font-bold text-blue-600 hover:underline">Tümünü Gör</Link>
          </div>
          
          <div className="space-y-4">
            {mockAssignments.map((assignment, i) => (
              <motion.div
                key={assignment.id}
                initial="hidden"
                animate="visible"
                variants={fadeIn}
                transition={{ delay: 0.2 + i * 0.1 }}
              >
                <Link
                  href={`/app/student/task/task3`}
                  className="group block p-6 rounded-[2.5rem] bg-white border border-slate-100 shadow-sm hover:shadow-2xl hover:shadow-blue-500/10 hover:border-blue-100 transition-all duration-500"
                >
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                    <div className="flex items-start gap-5">
                      <div className={`w-14 h-14 rounded-[1.25rem] flex items-center justify-center shrink-0 transition-transform duration-500 group-hover:scale-110 ${
                        assignment.status === "completed" ? "bg-emerald-50 text-emerald-600" :
                        assignment.status === "in-progress" ? "bg-blue-50 text-blue-600" :
                        "bg-slate-50 text-slate-400"
                      }`}>
                        {assignment.status === "completed" ? <CheckCircle2 className="w-7 h-7" /> : <BookOpen className="w-7 h-7" />}
                      </div>
                      <div>
                        <div className="flex items-center gap-3 mb-1">
                          <h3 className="text-lg font-black text-slate-900 group-hover:text-blue-600 transition-colors">
                            {assignment.title}
                          </h3>
                          <span className={`text-[10px] px-2 py-0.5 rounded-full font-black uppercase tracking-widest ${
                            assignment.status === "completed" ? "bg-emerald-100 text-emerald-700" :
                            assignment.status === "in-progress" ? "bg-blue-100 text-blue-700" :
                            "bg-slate-100 text-slate-500"
                          }`}>
                            {assignment.status === "completed" ? "TAMAMLANDI" : "DEVAM EDİYOR"}
                          </span>
                        </div>
                        <p className="text-sm text-slate-500 font-medium">
                          {assignment.subject} • <Clock className="inline w-3 h-3 mr-1" />{assignment.estimatedMinutes} dakika tahmini süre
                        </p>
                      </div>
                    </div>

                    <div className="flex flex-col items-end gap-2 shrink-0">
                      <div className="flex items-center gap-4 w-full md:w-48">
                        <div className="flex-1 h-2 bg-slate-100 rounded-full overflow-hidden">
                          <motion.div
                            initial={{ width: 0 }}
                            animate={{ width: `${(assignment.completedTaskCount / assignment.taskCount) * 100}%` }}
                            transition={{ duration: 1, delay: 0.5 }}
                            className="h-full bg-blue-600 rounded-full"
                          />
                        </div>
                        <span className="text-sm font-black text-slate-900">
                          {Math.round((assignment.completedTaskCount / assignment.taskCount) * 100)}%
                        </span>
                      </div>
                      <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">
                        {assignment.completedTaskCount} / {assignment.taskCount} ALT GÖREV
                      </p>
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Sidebar Info */}
        <div className="space-y-6">
          {/* AI Advisor Card */}
          <div className="p-8 rounded-[2.5rem] bg-gradient-to-br from-blue-600 to-indigo-700 text-white relative overflow-hidden group shadow-xl shadow-blue-500/20">
            <div className="absolute -right-4 -top-4 w-32 h-32 bg-white/10 rounded-full blur-2xl group-hover:scale-150 transition-transform duration-700" />
            <div className="relative z-10">
              <div className="w-12 h-12 rounded-2xl bg-white/20 backdrop-blur-md flex items-center justify-center mb-6">
                <Lightbulb className="w-6 h-6 text-yellow-300" />
              </div>
              <h3 className="text-xl font-black mb-3 leading-tight">Günün İpucu</h3>
              <p className="text-blue-50/80 text-sm font-medium leading-relaxed mb-6">
                "Kesirlerde çarpma yaparken payları kendi arasında, paydaları kendi arasında çarpmayı sakın unutma! 🧠"
              </p>
              <Link href="/app/student/task/task3" className="inline-flex items-center gap-2 text-sm font-black bg-white text-blue-600 px-6 py-3 rounded-2xl hover:bg-blue-50 transition-colors">
                Çalışmaya Devam Et <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          {/* Progress Chart Placeholder */}
          <div className="p-6 rounded-[2.5rem] bg-white border border-slate-100 shadow-sm">
            <div className="flex items-center gap-2 mb-6">
              <Calendar className="w-5 h-5 text-blue-600" />
              <h3 className="text-sm font-black text-slate-900 uppercase tracking-tight">Haftalık Performans</h3>
            </div>
            <div className="space-y-4">
              {progress.subjectBreakdown.map((sub) => (
                <div key={sub.subject}>
                  <div className="flex justify-between items-center mb-1.5 px-1">
                    <span className="text-xs font-bold text-slate-700">{sub.subject}</span>
                    <span className="text-xs font-black text-blue-600">%{sub.score}</span>
                  </div>
                  <div className="h-2.5 bg-slate-50 rounded-full border border-slate-100 overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${sub.score}%` }}
                      className="h-full bg-blue-500/80 rounded-full"
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Recent Achievements */}
          <div className="p-6 rounded-[2.5rem] bg-white border border-slate-100 shadow-sm">
             <div className="flex items-center gap-2 mb-6">
              <Zap className="w-5 h-5 text-amber-500" />
              <h3 className="text-sm font-black text-slate-900 uppercase tracking-tight">Son Başarılar</h3>
            </div>
            <div className="space-y-4">
              {progress.recentActivity.slice(0, 3).map((act) => (
                <div key={act.id} className="flex gap-4">
                  <div className="w-10 h-10 rounded-xl bg-slate-50 flex items-center justify-center shrink-0 border border-slate-100">
                    {act.type === "task_completed" ? <CheckCircle2 className="w-5 h-5 text-emerald-500" /> : <Star className="w-5 h-5 text-amber-500" />}
                  </div>
                  <div>
                    <p className="text-sm font-bold text-slate-900 leading-tight">{act.title}</p>
                    <p className="text-[11px] text-slate-400 font-medium mt-1 uppercase tracking-wider">{act.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
