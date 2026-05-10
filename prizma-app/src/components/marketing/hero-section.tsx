"use client";

// ============================================================
// PRIZMA — Hero Section
// Premium hero with gradient background, animated elements
// ============================================================

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Play, Sparkles, BookOpen, Users, Brain, CheckCircle2 } from "lucide-react";

export default function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden bg-[#F8FAFC]">
      {/* MEBI-Style Educational Soft Background with Colorful Overlapping Shapes */}
      <div className="absolute top-0 inset-x-0 h-[600px] bg-gradient-to-b from-blue-50 to-transparent pointer-events-none" />
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        
        {/* Soft Colorful Orbs (MEBI Aesthetic) */}
        <motion.div
          animate={{ x: [0, 20, 0], y: [0, -20, 0] }}
          transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
          className="absolute -top-[10%] right-[5%] w-[600px] h-[600px] bg-blue-400/20 rounded-full blur-[120px]"
        />
        <motion.div
          animate={{ x: [0, -30, 0], y: [0, 20, 0] }}
          transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-[20%] -left-[10%] w-[500px] h-[500px] bg-purple-400/20 rounded-full blur-[120px]"
        />
        <motion.div
          animate={{ x: [0, 15, 0], y: [0, 15, 0] }}
          transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
          className="absolute bottom-[20%] right-[25%] w-[400px] h-[400px] bg-amber-300/20 rounded-full blur-[100px]"
        />
        {/* Grid pattern overlay for structural feel */}
        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-[0.03] mix-blend-multiply" />
      </div>

      <div className="relative container-custom w-full pt-32 pb-24 md:pt-40 md:pb-32">
        <div className="grid lg:grid-cols-5 gap-16 lg:gap-12 items-center">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-3 text-left"
          >
            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white shadow-sm border border-slate-200 mb-8"
            >
              <div className="w-5 h-5 rounded-full bg-blue-100 flex items-center justify-center">
                <Sparkles className="w-3 h-3 text-blue-600" />
              </div>
              <span className="text-xs text-blue-900 font-bold tracking-wider uppercase">
                Yapay Zeka Destekli Öğrenme
              </span>
            </motion.div>

            <div className="mb-8">
              <h1 className="text-5xl md:text-7xl lg:text-[88px] font-black text-slate-900 tracking-tighter leading-[0.95] mb-6">
                Geleceğini <br />
                <span className="text-blue-600">Bugünden Şekillendir</span>
              </h1>
            </div>

            {/* Description */}
            <p className="text-xl md:text-2xl text-slate-500 font-medium leading-relaxed mb-10 max-w-2xl">
              Türkiye&apos;nin en gelişmiş adaptif öğrenme platformu ile kişiselleştirilmiş bir eğitim deneyimine adım atın.
            </p>

            {/* MEBI-Style Large CTAs */}
            <div className="flex flex-col sm:flex-row items-center gap-4 justify-start">
              <Link
                href="/auth"
                className="group flex items-center gap-3 px-10 py-5 bg-blue-600 text-white text-xl font-black rounded-3xl shadow-2xl shadow-blue-500/20 hover:bg-blue-700 hover:-translate-y-1 transition-all duration-300 w-full sm:w-auto justify-center"
              >
                Hemen Başla
                <ArrowRight className="w-6 h-6 group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link
                href="/about"
                className="group flex items-center gap-3 px-10 py-5 bg-white border-2 border-slate-100 text-slate-900 text-xl font-black rounded-3xl hover:border-blue-100 hover:bg-slate-50 transition-all duration-300 w-full sm:w-auto justify-center"
              >
                Sistemi İzle
              </Link>
            </div>

            {/* Trust Badges */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.2 }}
              className="flex flex-wrap items-center gap-6 mt-14 justify-center lg:justify-start"
            >
              {[
                { value: "Sınav Geri Sayım", label: "Hedefinize adım adım" },
                { value: "Sokratik YZ", label: "Ezberleme, Öğren" },
                { value: "Adaptif Arayüz", label: "Sana Özel Ekran" },
              ].map((stat) => (
                <div key={stat.label} className="bg-white px-5 py-3 rounded-xl shadow-sm border border-slate-100 flex items-start gap-3">
                  <div className="w-1.5 h-1.5 rounded-full bg-blue-500 mt-2 shrink-0" />
                  <div>
                    <div className="text-base font-bold text-slate-800">{stat.value}</div>
                    <div className="text-xs text-slate-500 font-medium">{stat.label}</div>
                  </div>
                </div>
              ))}
            </motion.div>
          </motion.div>

          {/* Right — Bright Feature Composition (MEBI Style) */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="relative hidden lg:block"
          >
            <div className="relative h-[600px] w-full flex items-center justify-center">
              
              {/* Main Center Card (Socratic AI) */}
              <motion.div 
                initial={{ y: 20 }} animate={{ y: 0 }} transition={{ duration: 2, repeat: Infinity, repeatType: "reverse", ease: "easeInOut" }}
                className="absolute z-20 w-[340px] bg-white rounded-3xl p-6 shadow-[0_20px_50px_rgba(0,0,0,0.08)] border border-slate-100"
              >
                <div className="flex items-center gap-4 mb-6 pb-6 border-b border-slate-100">
                  <div className="w-14 h-14 rounded-2xl bg-blue-100 flex items-center justify-center shrink-0">
                    <Brain className="w-7 h-7 text-blue-600" />
                  </div>
                  <div>
                    <h3 className="font-bold text-slate-800 text-lg">Sokratik Rehber</h3>
                    <p className="text-sm text-slate-500 font-medium">Soru Bankası & İpuçları</p>
                  </div>
                </div>
                <div className="space-y-4">
                  <div className="p-4 bg-slate-50 rounded-2xl rounded-tr-sm border border-slate-100/60 text-slate-600 text-sm font-medium">
                    2/5 + 1/3 işleminin sonucu nedir?
                  </div>
                  <div className="p-4 bg-blue-50 rounded-2xl rounded-tl-sm border border-blue-100 text-blue-900 text-sm font-medium ml-6">
                    Paydaları eşitlemen gerektiğini hatırla. 5 ve 3'ün ortak katı nedir?
                  </div>
                </div>
                <div className="mt-6 pt-4 border-t border-slate-100 flex justify-between items-center text-sm font-bold text-blue-600">
                  <span>Adım 1/3</span>
                  <span className="bg-blue-100 px-3 py-1 rounded-full">Devam Et</span>
                </div>
              </motion.div>

              {/* Floating Left Card (Exams/Targets) */}
              <motion.div 
                initial={{ y: -10 }} animate={{ y: 10 }} transition={{ duration: 2.5, repeat: Infinity, repeatType: "reverse", ease: "easeInOut", delay: 0.5 }}
                className="absolute z-10 -left-[40px] top-[15%] w-[260px] bg-white rounded-3xl p-5 shadow-[0_15px_40px_rgba(0,0,0,0.05)] border border-slate-100"
              >
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-xl bg-orange-100 flex items-center justify-center shrink-0">
                    <CheckCircle2 className="w-5 h-5 text-orange-600" />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-800">Hedef Performans</h4>
                    <p className="text-xs text-slate-500 font-medium">YKS Deneme #4</p>
                  </div>
                </div>
                <div className="space-y-3">
                  <div>
                    <div className="flex justify-between text-xs font-bold text-slate-700 mb-1">
                      <span>Matematik</span>
                      <span>%85</span>
                    </div>
                    <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                      <div className="h-full bg-blue-500 w-[85%] rounded-full" />
                    </div>
                  </div>
                  <div>
                    <div className="flex justify-between text-xs font-bold text-slate-700 mb-1">
                      <span>Fizik</span>
                      <span>%60</span>
                    </div>
                    <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                      <div className="h-full bg-orange-500 w-[60%] rounded-full" />
                    </div>
                  </div>
                </div>
              </motion.div>

              {/* Floating Right Card (Tasks) */}
              <motion.div 
                initial={{ y: 0 }} animate={{ y: -15 }} transition={{ duration: 3, repeat: Infinity, repeatType: "reverse", ease: "easeInOut", delay: 1 }}
                className="absolute z-10 -right-[40px] bottom-[20%] w-[240px] bg-white rounded-3xl p-5 shadow-[0_15px_40px_rgba(0,0,0,0.06)] border border-slate-100"
              >
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-xl bg-emerald-100 flex items-center justify-center shrink-0">
                    <BookOpen className="w-5 h-5 text-emerald-600" />
                  </div>
                  <h4 className="font-bold text-slate-800">Günlük Plan</h4>
                </div>
                <ul className="space-y-3">
                  <li className="flex items-center gap-3 text-sm font-medium text-slate-600">
                    <div className="w-5 h-5 rounded-full bg-emerald-500 flex items-center justify-center">
                      <CheckCircle2 className="w-3 h-3 text-white" />
                    </div>
                    Türev Testi
                  </li>
                  <li className="flex items-center gap-3 text-sm font-bold text-slate-800">
                    <div className="w-5 h-5 rounded-full border-2 border-slate-300" />
                    Biyoloji Özeti
                  </li>
                </ul>
              </motion.div>

            </div>
          </motion.div>
        </div>
      </div>

      {/* Bottom Gradient Fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-white to-transparent" />
    </section>
  );
}
