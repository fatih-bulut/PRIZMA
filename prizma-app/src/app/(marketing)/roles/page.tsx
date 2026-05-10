"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { GraduationCap, Users, HeartHandshake, CheckCircle2, ArrowRight } from "lucide-react";

const fadeIn = { hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } };
const stagger = { hidden: {}, visible: { transition: { staggerChildren: 0.15 } } };

const roles = [
  {
    icon: GraduationCap, role: "Öğrenci", color: "from-blue-500 to-cyan-500", bgColor: "bg-blue-50",
    title: "Kendi Hızında Öğren",
    description: "Adaptif arayüz, Sokratik ipuçları ve kişisel ilerleme takibi ile öğrenme deneyimini yönet.",
    features: ["Kişisel görev listesi ve ilerleme takibi", "Kademeli ipucu sistemi (cevap değil, yönlendirme)", "5 farklı arayüz modu", "Görev sonu öz değerlendirme", "Çalışma serisi ve XP sistemi"],
    link: "/app/student/dashboard",
  },
  {
    icon: Users, role: "Öğretmen", color: "from-emerald-500 to-teal-500", bgColor: "bg-emerald-50",
    title: "Sınıfını Tanı, Doğru Müdahale Et",
    description: "Pedagojik içgörüler, zorlanma haritaları ve müdahale önerileri ile öğretme sürecini güçlendir.",
    features: ["Sınıf performans özeti", "Zorlanma alanları ve ipucu trendleri", "Bireysel öğrenci detayları", "Müdahale önerileri", "Ödev yönetimi"],
    link: "/app/teacher/dashboard",
  },
  {
    icon: HeartHandshake, role: "Veli", color: "from-purple-500 to-violet-500", bgColor: "bg-purple-50",
    title: "Çocuğunuzun Yanında Olun",
    description: "Gizlilik odaklı özetler, öğretmen notları ve ev desteği önerileri ile çocuğunuzu destekleyin.",
    features: ["Haftalık özet raporları", "Güçlü ve destek alanları", "Öğretmen notları", "Ev desteği önerileri", "Gizlilik güvencesi"],
    link: "/app/parent/dashboard",
  },
];

export default function RolesPage() {
  return (
    <main>
      <section className="relative pt-32 pb-20 gradient-bg-hero overflow-hidden">
        <div className="absolute inset-0 grid-pattern opacity-30" />
        <div className="container-custom relative text-center">
          <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-white mb-6">
            Roller
          </motion.h1>
          <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="text-lg text-white/60 max-w-2xl mx-auto">
            Her rol için özel tasarlanmış, güvenli ve destekleyici deneyimler.
          </motion.p>
        </div>
        <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-white to-transparent" />
      </section>

      <section className="section-padding">
        <div className="container-custom">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger} className="space-y-8">
            {roles.map((r) => (
              <motion.div key={r.role} variants={fadeIn} className="grid lg:grid-cols-2 gap-8 p-8 rounded-2xl bg-white border border-slate-100 shadow-sm">
                <div>
                  <div className={`w-14 h-14 rounded-2xl ${r.bgColor} flex items-center justify-center mb-4`}>
                    <r.icon className="w-7 h-7 text-slate-700" />
                  </div>
                  <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">{r.role}</span>
                  <h2 className="text-2xl font-bold text-[#0F1729] mt-2 mb-3">{r.title}</h2>
                  <p className="text-slate-500 leading-relaxed mb-6">{r.description}</p>
                  <Link
                    href={r.link}
                    className={`inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r ${r.color} text-white font-semibold rounded-xl hover:shadow-lg transition-all`}
                  >
                    Paneli İncele <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
                <div>
                  <ul className="space-y-3">
                    {r.features.map((f) => (
                      <li key={f} className="flex items-start gap-3 p-3 rounded-xl bg-slate-50">
                        <CheckCircle2 className="w-5 h-5 text-emerald-500 mt-0.5 shrink-0" />
                        <span className="text-sm text-slate-600">{f}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>
    </main>
  );
}
