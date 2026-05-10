"use client";

// ============================================================
// PRIZMA — Teacher Dashboard (MEBİ Redesign)
// ============================================================

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  Users,
  BookOpen,
  AlertTriangle,
  TrendingUp,
  Clock,
  Lightbulb,
  ArrowRight,
  CheckCircle2,
  BarChart3,
  Plus,
  ChevronRight,
  Target,
  LayoutGrid
} from "lucide-react";
import { mockTeacher, mockTeacherInsights, mockStudents } from "@/data/mock-data";
import { useCurrentUser } from "@/lib/use-current-user";
import { cn } from "@/lib/utils";

const teacher = mockTeacher;
const insights = mockTeacherInsights;

const fadeIn = { hidden: { opacity: 0, y: 15 }, visible: { opacity: 1, y: 0 } };

export default function TeacherDashboard() {
  const { user } = useCurrentUser();
  const teacherName = user?.fullName || teacher.name;

  return (
    <div className="max-w-[1400px] mx-auto space-y-10 py-8 px-4 md:px-8 text-left">
      {/* MEBI Style Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div className="text-left">
          <h1 className="text-4xl md:text-5xl font-black text-slate-900 tracking-tight mb-3">
            Hoş geldin, {teacherName} 📚
          </h1>
          <p className="text-lg text-slate-500 font-medium">
            {teacher.school} • <span className="text-emerald-600 font-black">{teacher.totalStudents} Öğrenci</span> • {teacher.classes.length} Aktif Sınıf
          </p>
        </div>
        
        <button className="flex items-center gap-3 px-8 py-4 bg-emerald-600 text-white font-black text-sm rounded-[1.5rem] shadow-lg shadow-emerald-500/20 hover:bg-emerald-700 hover:-translate-y-0.5 transition-all">
          <Plus className="w-5 h-5" />
          YENİ ÖDEV OLUŞTUR
        </button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {[
          { icon: Users, label: "Toplam Öğrenci", value: "83", color: "text-blue-600", bg: "bg-blue-50/50" },
          { icon: CheckCircle2, label: "Tamamlanma Oranı", value: "%72", color: "text-emerald-600", bg: "bg-emerald-50/50" },
          { icon: Lightbulb, label: "İpucu Talepleri", value: "156", color: "text-amber-600", bg: "bg-amber-50/50" },
          { icon: Clock, label: "Ortalama Süre", value: "22 dk", color: "text-purple-600", bg: "bg-purple-50/50" },
        ].map((stat, i) => (
          <motion.div
            key={stat.label}
            initial="hidden"
            animate="visible"
            variants={fadeIn}
            transition={{ delay: i * 0.1 }}
            className="p-6 rounded-[2rem] bg-white border border-slate-100 shadow-[0_4px_20px_rgba(0,0,0,0.03)] hover:shadow-xl hover:shadow-emerald-500/5 transition-all duration-300"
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
        {/* Insights Column */}
        <div className="lg:col-span-2 space-y-8">
          <div className="flex items-center justify-between border-b border-slate-100 pb-4">
            <div className="flex items-center gap-2">
              <TrendingUp className="w-5 h-5 text-emerald-600" />
              <h2 className="text-xl font-black text-slate-900 uppercase tracking-tight">Pedagojik İçgörüler</h2>
            </div>
          </div>

          <div className="space-y-4">
            {insights.map((insight, i) => (
              <motion.div
                key={insight.id}
                initial="hidden"
                animate="visible"
                variants={fadeIn}
                transition={{ delay: 0.2 + i * 0.1 }}
                className={cn(
                  "p-6 rounded-[2.5rem] bg-white border hover:shadow-xl transition-all duration-500",
                  insight.severity === "action" ? "border-amber-200 bg-amber-50/20" :
                  insight.severity === "attention" ? "border-blue-200 bg-blue-50/20" :
                  "border-slate-100 shadow-sm"
                )}
              >
                <div className="flex items-start gap-5">
                  <div className={cn(
                    "w-14 h-14 rounded-[1.25rem] flex items-center justify-center shrink-0 shadow-sm",
                    insight.type === "struggle" ? "bg-red-50 text-red-500" :
                    insight.type === "improvement" ? "bg-emerald-50 text-emerald-600" :
                    "bg-blue-50 text-blue-600"
                  )}>
                    {insight.type === "struggle" ? <AlertTriangle className="w-7 h-7" /> :
                     insight.type === "improvement" ? <TrendingUp className="w-7 h-7" /> :
                     <Lightbulb className="w-7 h-7" />}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-2">
                      <h3 className="text-lg font-black text-slate-900">{insight.title}</h3>
                      <span className={cn(
                        "text-[10px] px-3 py-1 rounded-full font-black uppercase tracking-widest",
                        insight.severity === "action" ? "bg-amber-100 text-amber-700" :
                        insight.severity === "attention" ? "bg-blue-100 text-blue-700" :
                        "bg-slate-100 text-slate-500"
                      )}>
                        {insight.severity === "action" ? "EYLEM GEREKLİ" : "DİKKAT"}
                      </span>
                    </div>
                    <p className="text-sm text-slate-600 font-medium leading-relaxed">{insight.description}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="pt-6">
            <h2 className="text-xl font-black text-slate-900 uppercase tracking-tight mb-6">Aktif Sınıflarım</h2>
            <div className="grid md:grid-cols-2 gap-6">
              {teacher.classes.map((cls) => (
                <Link
                  key={cls.id}
                  href={`/app/teacher/class/${cls.id}`}
                  className="group p-6 rounded-[2rem] bg-white border border-slate-100 shadow-sm hover:shadow-2xl hover:shadow-emerald-500/10 hover:border-emerald-100 transition-all duration-500"
                >
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-lg font-black text-slate-900 group-hover:text-emerald-600 transition-colors">
                      {cls.name}
                    </h3>
                    <div className="w-8 h-8 rounded-full bg-slate-50 flex items-center justify-center group-hover:bg-emerald-50 transition-colors">
                      <ChevronRight className="w-5 h-5 text-slate-300 group-hover:text-emerald-600" />
                    </div>
                  </div>
                  <div className="flex flex-wrap gap-4 text-xs font-bold text-slate-400 uppercase tracking-widest">
                    <span className="flex items-center gap-1.5"><Users className="w-3.5 h-3.5" /> {cls.studentCount} ÖĞRENCİ</span>
                    <span className="flex items-center gap-1.5"><Target className="w-3.5 h-3.5" /> {cls.grade}. SINIF</span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Urgent Attention Grid */}
          <div className="p-8 rounded-[2.5rem] bg-white border border-slate-100 shadow-sm">
            <div className="flex items-center gap-3 mb-6">
              <AlertTriangle className="w-5 h-5 text-red-500" />
              <h3 className="text-sm font-black text-slate-900 uppercase tracking-tight">İlgi Bekleyenler</h3>
            </div>
            <div className="space-y-4">
              {mockStudents.filter(s => s.streak < 5).map((student) => (
                <Link
                  key={student.id}
                  href={`/app/teacher/student/${student.id}`}
                  className="flex items-center gap-4 p-4 rounded-2xl hover:bg-slate-50 transition-all group"
                >
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-emerald-500 to-teal-600 flex items-center justify-center text-white font-black shadow-md shadow-emerald-500/10 group-hover:scale-105 transition-transform">
                    {student.name[0]}
                  </div>
                  <div className="flex-1 min-w-0 text-left">
                    <p className="text-sm font-black text-slate-900 truncate">{student.name}</p>
                    <p className="text-[10px] text-red-500 font-bold uppercase tracking-widest mt-0.5">Düşük Etkileşim</p>
                  </div>
                </Link>
              ))}
            </div>
          </div>

          {/* Top Hint Topics */}
          <div className="p-8 rounded-[2.5rem] bg-slate-900 text-white shadow-xl shadow-slate-900/20">
            <h3 className="text-sm font-black uppercase tracking-widest text-slate-400 mb-6">Trend Analizi</h3>
            <div className="space-y-6">
              {[
                { topic: "Kesir İşlemleri", count: 48, percent: 100, color: "bg-blue-400" },
                { topic: "Oran-Orantı", count: 35, percent: 73, color: "bg-emerald-400" },
                { topic: "Denklem Kurma", count: 28, percent: 58, color: "bg-amber-400" },
              ].map((item) => (
                <div key={item.topic}>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-bold">{item.topic}</span>
                    <span className="text-xs font-black text-slate-400">{item.count} İPUCU</span>
                  </div>
                  <div className="h-2 bg-white/10 rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${item.percent}%` }}
                      className={cn("h-full rounded-full", item.color)}
                    />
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
