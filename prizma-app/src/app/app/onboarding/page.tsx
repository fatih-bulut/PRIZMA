"use client";

// ============================================================
// PRIZMA — Onboarding Flow
// ============================================================

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  GraduationCap,
  Users,
  HeartHandshake,
  ArrowRight,
  ArrowLeft,
  CheckCircle2,
  Type,
  Eye,
  Accessibility,
  Compass,
  Sparkles,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { UserRole } from "@/types";

const steps = [
  { id: "role", title: "Rolünü Seç", description: "PRIZMA'yı nasıl kullanacağını belirle." },
  { id: "level", title: "Sınıf Seviyesi", description: "Sınıf seviyeni seç." },
  { id: "preferences", title: "Tercihler", description: "Öğrenme deneyimini özelleştir." },
  { id: "camera", title: "Kamera (İsteğe Bağlı)", description: "Kamera özelliği hakkında bilgi." },
  { id: "done", title: "Hazırsın!", description: "Her şey tamam." },
];

export default function OnboardingPage() {
  const [currentStep, setCurrentStep] = useState(0);
  const [selectedRole, setSelectedRole] = useState<UserRole | null>(null);
  const [selectedGrade, setSelectedGrade] = useState<number | null>(null);
  const [fontSize, setFontSize] = useState(2);
  const [reduceMotion, setReduceMotion] = useState(false);
  const [guidanceLevel, setGuidanceLevel] = useState(1);

  const next = () => currentStep < steps.length - 1 && setCurrentStep(currentStep + 1);
  const prev = () => currentStep > 0 && setCurrentStep(currentStep - 1);

  const roles = [
    { value: "student" as UserRole, icon: GraduationCap, label: "Öğrenci", description: "Görevler, ipuçları ve ilerleme takibi ile öğren." },
    { value: "teacher" as UserRole, icon: Users, label: "Öğretmen", description: "Sınıf yönetimi, içgörüler ve pedagojik destek." },
    { value: "parent" as UserRole, icon: HeartHandshake, label: "Veli", description: "Çocuğunuzun öğrenme sürecini destekleyin." },
  ];

  return (
    <div className="max-w-2xl mx-auto">
      {/* Progress */}
      <div className="flex items-center gap-2 mb-8">
        {steps.map((step, i) => (
          <div key={step.id} className="flex-1 flex items-center gap-2">
            <div
              className={cn(
                "h-1.5 flex-1 rounded-full transition-all duration-300",
                i <= currentStep ? "bg-[#4A6FA5]" : "bg-slate-200"
              )}
            />
          </div>
        ))}
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={currentStep}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
          transition={{ duration: 0.3 }}
        >
          {/* Step 1: Role Selection */}
          {currentStep === 0 && (
            <div className="space-y-6">
              <div className="text-center">
                <div className="relative w-16 h-16 mx-auto mb-4">
                  <Image src="/logo.png" alt="PRIZMA" fill className="object-contain" />
                </div>
                <h1 className="text-2xl font-bold text-[#0F1729] mb-2">PRIZMA&apos;ya Hoş Geldin!</h1>
                <p className="text-sm text-slate-400">Başlamak için rolünü seç.</p>
              </div>
              <div className="space-y-3">
                {roles.map((role) => (
                  <button
                    key={role.value}
                    onClick={() => setSelectedRole(role.value)}
                    className={cn(
                      "w-full flex items-center gap-4 p-5 rounded-2xl border-2 transition-all duration-200 text-left",
                      selectedRole === role.value
                        ? "border-[#4A6FA5] bg-[#4A6FA5]/5"
                        : "border-slate-200 hover:border-slate-300"
                    )}
                  >
                    <div className={cn(
                      "w-12 h-12 rounded-xl flex items-center justify-center",
                      selectedRole === role.value ? "bg-[#4A6FA5]" : "bg-slate-100"
                    )}>
                      <role.icon className={cn("w-6 h-6", selectedRole === role.value ? "text-white" : "text-slate-500")} />
                    </div>
                    <div>
                      <div className="text-sm font-bold text-[#0F1729]">{role.label}</div>
                      <p className="text-xs text-slate-400 mt-0.5">{role.description}</p>
                    </div>
                    {selectedRole === role.value && (
                      <CheckCircle2 className="w-5 h-5 text-[#4A6FA5] ml-auto" />
                    )}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Step 2: Grade Level */}
          {currentStep === 1 && (
            <div className="space-y-6">
              <div className="text-center">
                <h1 className="text-2xl font-bold text-[#0F1729] mb-2">Sınıf Seviyesi</h1>
                <p className="text-sm text-slate-400">Hangi sınıf seviyesindesin?</p>
              </div>
              <div className="grid grid-cols-4 gap-3">
                {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12].map((grade) => (
                  <button
                    key={grade}
                    onClick={() => setSelectedGrade(grade)}
                    className={cn(
                      "p-4 rounded-xl border-2 text-center font-bold transition-all",
                      selectedGrade === grade
                        ? "border-[#4A6FA5] bg-[#4A6FA5]/5 text-[#4A6FA5]"
                        : "border-slate-200 text-slate-500 hover:border-slate-300"
                    )}
                  >
                    {grade}
                  </button>
                ))}
              </div>
              <p className="text-xs text-center text-slate-400">
                💡 Sınıf seviyesi, görev zorluk seviyelerini ve içerik uyumunu belirler.
              </p>
            </div>
          )}

          {/* Step 3: Preferences */}
          {currentStep === 2 && (
            <div className="space-y-6">
              <div className="text-center">
                <h1 className="text-2xl font-bold text-[#0F1729] mb-2">Öğrenme Tercihleri</h1>
                <p className="text-sm text-slate-400">Deneyimini özelleştir. Bunları istediğin zaman değiştirebilirsin.</p>
              </div>
              <div className="space-y-5 p-6 rounded-2xl bg-white border border-slate-100 shadow-sm">
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-2">
                      <Type className="w-4 h-4 text-slate-400" />
                      <label className="text-sm font-medium text-slate-700">Yazı Boyutu</label>
                    </div>
                    <span className="text-xs text-slate-400">{["XS", "S", "M", "L", "XL"][fontSize]}</span>
                  </div>
                  <input type="range" min={0} max={4} value={fontSize} onChange={(e) => setFontSize(Number(e.target.value))} className="w-full accent-[#4A6FA5]" />
                </div>

                <div className="flex items-center justify-between p-3 rounded-xl bg-slate-50">
                  <div className="flex items-center gap-2">
                    <Accessibility className="w-4 h-4 text-slate-400" />
                    <div>
                      <div className="text-sm font-medium text-slate-700">Hareketi Azalt</div>
                      <p className="text-[10px] text-slate-400">Animasyonları minimuma indirir.</p>
                    </div>
                  </div>
                  <button
                    onClick={() => setReduceMotion(!reduceMotion)}
                    className={cn("relative w-12 h-6 rounded-full transition-colors", reduceMotion ? "bg-[#4A6FA5]" : "bg-slate-300")}
                  >
                    <div className={cn("absolute top-0.5 w-5 h-5 rounded-full bg-white shadow transition-all", reduceMotion ? "left-[26px]" : "left-0.5")} />
                  </button>
                </div>

                <div>
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-2">
                      <Compass className="w-4 h-4 text-slate-400" />
                      <label className="text-sm font-medium text-slate-700">Rehberlik Yoğunluğu</label>
                    </div>
                    <span className="text-xs text-slate-400">{["Minimum", "Normal", "Detaylı"][guidanceLevel]}</span>
                  </div>
                  <input type="range" min={0} max={2} value={guidanceLevel} onChange={(e) => setGuidanceLevel(Number(e.target.value))} className="w-full accent-[#4A6FA5]" />
                </div>
              </div>
            </div>
          )}

          {/* Step 4: Camera Notice */}
          {currentStep === 3 && (
            <div className="space-y-6">
              <div className="text-center">
                <h1 className="text-2xl font-bold text-[#0F1729] mb-2">Kamera Özelliği</h1>
                <p className="text-sm text-slate-400">Bu adım tamamen isteğe bağlıdır.</p>
              </div>
              <div className="p-6 rounded-2xl bg-amber-50 border border-amber-200">
                <div className="flex items-center gap-2 mb-3">
                  <Eye className="w-5 h-5 text-amber-600" />
                  <h3 className="text-base font-bold text-amber-800">Varsayılan: Kapalı</h3>
                </div>
                <p className="text-sm text-amber-700 leading-relaxed mb-4">
                  Kamera tabanlı odak sinyalleri, öğrenme deneyimini iyileştirmek için isteğe bağlı olarak sunulabilir.
                  Bu özellik:
                </p>
                <ul className="space-y-2 text-sm text-amber-700">
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-amber-500 mt-0.5 shrink-0" />
                    Varsayılan olarak kapalıdır
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-amber-500 mt-0.5 shrink-0" />
                    Yalnızca açık onay ile etkinleşir
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-amber-500 mt-0.5 shrink-0" />
                    Hiçbir zaman görüntü kaydı yapmaz
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-amber-500 mt-0.5 shrink-0" />
                    Gözetim aracı olarak kullanılmaz
                  </li>
                </ul>
                <p className="text-xs text-amber-500 mt-4">
                  💡 Neden soruyoruz: Şeffaflık ilkemiz gereği, bu özelliğin varlığını baştan belirtiyoruz.
                  İstediğiniz zaman ayarlardan kontrol edebilirsiniz.
                </p>
              </div>
            </div>
          )}

          {/* Step 5: Done */}
          {currentStep === 4 && (
            <div className="text-center space-y-6 py-8">
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: "spring", stiffness: 200, damping: 20 }}
                className="w-20 h-20 mx-auto rounded-full bg-emerald-100 flex items-center justify-center"
              >
                <Sparkles className="w-10 h-10 text-emerald-600" />
              </motion.div>
              <h1 className="text-2xl font-bold text-[#0F1729]">Her Şey Hazır! 🎉</h1>
              <p className="text-sm text-slate-500 max-w-md mx-auto leading-relaxed">
                Tercihlerini kaydettik. Öğrenme yolculuğun başlamak üzere. Tercihlerini istediğin zaman
                ayarlardan değiştirebilirsin.
              </p>
              <Link
                href={
                  selectedRole === "teacher"
                    ? "/app/teacher/dashboard"
                    : selectedRole === "parent"
                    ? "/app/parent/dashboard"
                    : "/app/student/dashboard"
                }
                className="inline-flex items-center gap-2 px-8 py-3.5 bg-gradient-to-r from-[#4A6FA5] to-[#6B8FC5] text-white font-semibold rounded-2xl hover:shadow-lg hover:shadow-blue-500/20 transition-all"
              >
                Panelime Git
                <ArrowRight className="w-5 h-5" />
              </Link>
            </div>
          )}
        </motion.div>
      </AnimatePresence>

      {/* Navigation */}
      {currentStep < 4 && (
        <div className="flex items-center justify-between mt-8">
          <button
            onClick={prev}
            disabled={currentStep === 0}
            className={cn(
              "flex items-center gap-2 px-4 py-2 text-sm font-medium rounded-xl transition-colors",
              currentStep === 0
                ? "text-slate-300 cursor-not-allowed"
                : "text-slate-500 hover:text-slate-700 hover:bg-slate-100"
            )}
          >
            <ArrowLeft className="w-4 h-4" />
            Geri
          </button>
          <div className="text-xs text-slate-400">
            {currentStep + 1} / {steps.length}
          </div>
          <button
            onClick={next}
            className="flex items-center gap-2 px-6 py-2.5 bg-[#4A6FA5] text-white text-sm font-semibold rounded-xl hover:bg-[#3B5998] transition-colors"
          >
            İleri
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      )}
    </div>
  );
}
