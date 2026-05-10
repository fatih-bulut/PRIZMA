"use client";

// ============================================================
// PRIZMA — Teacher Class View
// ============================================================

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowLeft, Users, BarChart3, BookOpen, TrendingUp, AlertTriangle, ChevronRight, Lightbulb } from "lucide-react";
import { mockStudents, mockAssignments } from "@/data/mock-data";
import { cn } from "@/lib/utils";

const fadeIn = { hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } };

export default function ClassPage() {
  return (
    <div className="max-w-5xl mx-auto space-y-6">
      <div className="flex items-center gap-4">
        <Link href="/app/teacher/dashboard" className="p-2 rounded-xl hover:bg-slate-100 text-slate-400 hover:text-slate-600 transition-colors">
          <ArrowLeft className="w-5 h-5" />
        </Link>
        <div>
          <h1 className="text-2xl font-bold text-[#0F1729]">7-A Sınıfı</h1>
          <p className="text-sm text-slate-400">Matematik · 28 öğrenci</p>
        </div>
      </div>

      {/* Class Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { icon: Users, label: "Öğrenci", value: "28", bg: "bg-blue-50", color: "text-blue-500" },
          { icon: BarChart3, label: "Ort. Başarı", value: "%76", bg: "bg-emerald-50", color: "text-emerald-500" },
          { icon: BookOpen, label: "Aktif Ödev", value: "3", bg: "bg-purple-50", color: "text-purple-500" },
          { icon: Lightbulb, label: "İpucu/Hafta", value: "86", bg: "bg-amber-50", color: "text-amber-500" },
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

      {/* Student List */}
      <div className="p-6 rounded-2xl bg-white border border-slate-100 shadow-sm">
        <h2 className="text-lg font-bold text-[#0F1729] mb-4">Öğrenci Listesi</h2>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="text-left text-xs text-slate-400 border-b border-slate-100">
                <th className="pb-3 font-semibold">Öğrenci</th>
                <th className="pb-3 font-semibold">Tamamlama</th>
                <th className="pb-3 font-semibold">Seri</th>
                <th className="pb-3 font-semibold">Durum</th>
                <th className="pb-3 font-semibold"></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {mockStudents.map((student) => (
                <tr key={student.id} className="group hover:bg-slate-50/50">
                  <td className="py-3">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-gradient-to-br from-[#4A6FA5] to-[#6B8FC5] flex items-center justify-center">
                        <span className="text-white text-xs font-bold">{student.name[0]}</span>
                      </div>
                      <div>
                        <div className="text-sm font-semibold text-slate-700">{student.name}</div>
                        <div className="text-[10px] text-slate-400">Tercih: {student.preferredMode}</div>
                      </div>
                    </div>
                  </td>
                  <td className="py-3">
                    <div className="flex items-center gap-2">
                      <div className="w-20 h-1.5 bg-slate-100 rounded-full overflow-hidden">
                        <div
                          className="h-full bg-[#4A6FA5] rounded-full"
                          style={{ width: `${(student.completedTasks / 120) * 100}%` }}
                        />
                      </div>
                      <span className="text-xs text-slate-500">{student.completedTasks}</span>
                    </div>
                  </td>
                  <td className="py-3">
                    <span className={cn(
                      "text-xs font-semibold",
                      student.streak >= 10 ? "text-emerald-500" :
                      student.streak >= 5 ? "text-amber-500" : "text-red-500"
                    )}>
                      {student.streak} gün
                    </span>
                  </td>
                  <td className="py-3">
                    {student.streak < 5 ? (
                      <span className="badge badge-warning">Destek Gerekli</span>
                    ) : student.streak >= 10 ? (
                      <span className="badge badge-success">İyi Gidiyor</span>
                    ) : (
                      <span className="badge badge-neutral">Normal</span>
                    )}
                  </td>
                  <td className="py-3">
                    <Link
                      href={`/app/teacher/student/${student.id}`}
                      className="p-1.5 rounded-lg hover:bg-slate-100 text-slate-300 group-hover:text-slate-500 transition-colors inline-flex"
                    >
                      <ChevronRight className="w-4 h-4" />
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Recent Assignments */}
      <div className="p-6 rounded-2xl bg-white border border-slate-100 shadow-sm">
        <h2 className="text-lg font-bold text-[#0F1729] mb-4">Son Ödevler</h2>
        <div className="space-y-3">
          {mockAssignments.map((a) => (
            <div key={a.id} className="flex items-center justify-between p-4 rounded-xl bg-slate-50 border border-slate-100">
              <div>
                <h3 className="text-sm font-semibold text-slate-700">{a.title}</h3>
                <p className="text-xs text-slate-400 mt-0.5">{a.subject} · {a.taskCount} görev</p>
              </div>
              <span className={cn(
                "text-xs px-2.5 py-1 rounded-full font-medium",
                a.status === "completed" ? "bg-emerald-50 text-emerald-600" :
                a.status === "in-progress" ? "bg-blue-50 text-blue-600" : "bg-slate-100 text-slate-500"
              )}>
                {a.status === "completed" ? "Tamamlandı" : a.status === "in-progress" ? "Devam Ediyor" : "Bekliyor"}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
