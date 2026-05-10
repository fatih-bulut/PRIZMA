"use client";

// ============================================================
// PRIZMA — Student Settings
// ============================================================

import React, { useState } from "react";
import { motion } from "framer-motion";
import { Settings, Eye, Type, Accessibility, Monitor, Sun, Moon, Compass, Target, BookOpen, Layout, Volume2, Bell } from "lucide-react";
import { ADAPTIVE_MODE_INFO, AdaptiveMode } from "@/types";
import { cn } from "@/lib/utils";

const fadeIn = { hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } };

export default function StudentSettings() {
  const [fontSize, setFontSize] = useState(2);
  const [contrast, setContrast] = useState(1);
  const [reduceMotion, setReduceMotion] = useState(false);
  const [selectedMode, setSelectedMode] = useState<AdaptiveMode>("standard");
  const [guidanceLevel, setGuidanceLevel] = useState(2);

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-[#0F1729]">Ayarlar</h1>
        <p className="text-sm text-slate-400 mt-1">Öğrenme deneyimini tercihlerine göre özelleştir</p>
      </div>

      {/* Adaptive Mode */}
      <motion.div initial="hidden" animate="visible" variants={fadeIn} className="p-6 rounded-2xl bg-white border border-slate-100 shadow-sm">
        <div className="flex items-center gap-2 mb-4">
          <Layout className="w-5 h-5 text-[#4A6FA5]" />
          <h2 className="text-base font-bold text-[#0F1729]">Arayüz Modu</h2>
        </div>
        <p className="text-xs text-slate-400 mb-4">Öğrenme tarzına en uygun arayüz modunu seç.</p>
        <div className="grid sm:grid-cols-2 gap-3">
          {(Object.entries(ADAPTIVE_MODE_INFO) as [AdaptiveMode, typeof ADAPTIVE_MODE_INFO[AdaptiveMode]][]).map(([mode, info]) => (
            <button
              key={mode}
              onClick={() => setSelectedMode(mode)}
              className={cn(
                "p-4 rounded-xl border-2 text-left transition-all duration-200",
                selectedMode === mode
                  ? "border-[#4A6FA5] bg-[#4A6FA5]/5"
                  : "border-slate-200 hover:border-slate-300"
              )}
            >
              <div className="text-sm font-semibold text-[#0F1729] mb-1">{info.label}</div>
              <p className="text-xs text-slate-400 leading-relaxed">{info.description}</p>
            </button>
          ))}
        </div>
      </motion.div>

      {/* Text & Readability */}
      <motion.div initial="hidden" animate="visible" variants={fadeIn} transition={{ delay: 0.1 }} className="p-6 rounded-2xl bg-white border border-slate-100 shadow-sm">
        <div className="flex items-center gap-2 mb-4">
          <Type className="w-5 h-5 text-[#4A6FA5]" />
          <h2 className="text-base font-bold text-[#0F1729]">Metin ve Okunabilirlik</h2>
        </div>
        <div className="space-y-6">
          <div>
            <div className="flex items-center justify-between mb-2">
              <label className="text-sm text-slate-600 font-medium">Yazı Boyutu</label>
              <span className="text-xs text-slate-400">{["Küçük", "Normal", "Orta", "Büyük", "Çok Büyük"][fontSize]}</span>
            </div>
            <input
              type="range"
              min={0}
              max={4}
              value={fontSize}
              onChange={(e) => setFontSize(Number(e.target.value))}
              className="w-full accent-[#4A6FA5]"
            />
            <div className="flex justify-between text-[10px] text-slate-300 mt-1">
              <span>Aa</span>
              <span className="text-base">Aa</span>
            </div>
          </div>

          <div>
            <div className="flex items-center justify-between mb-2">
              <label className="text-sm text-slate-600 font-medium">Kontrast</label>
              <span className="text-xs text-slate-400">{["Düşük", "Normal", "Yüksek"][contrast]}</span>
            </div>
            <input
              type="range"
              min={0}
              max={2}
              value={contrast}
              onChange={(e) => setContrast(Number(e.target.value))}
              className="w-full accent-[#4A6FA5]"
            />
          </div>
        </div>
      </motion.div>

      {/* Accessibility */}
      <motion.div initial="hidden" animate="visible" variants={fadeIn} transition={{ delay: 0.2 }} className="p-6 rounded-2xl bg-white border border-slate-100 shadow-sm">
        <div className="flex items-center gap-2 mb-4">
          <Accessibility className="w-5 h-5 text-[#4A6FA5]" />
          <h2 className="text-base font-bold text-[#0F1729]">Erişilebilirlik</h2>
        </div>
        <div className="space-y-4">
          <div className="flex items-center justify-between p-4 rounded-xl bg-slate-50 border border-slate-100">
            <div>
              <div className="text-sm font-medium text-slate-700">Hareketi Azalt</div>
              <p className="text-xs text-slate-400 mt-0.5">Animasyonları ve geçişleri minimuma indirir.</p>
            </div>
            <button
              onClick={() => setReduceMotion(!reduceMotion)}
              className={cn(
                "relative w-12 h-6 rounded-full transition-colors",
                reduceMotion ? "bg-[#4A6FA5]" : "bg-slate-300"
              )}
            >
              <div className={cn(
                "absolute top-0.5 w-5 h-5 rounded-full bg-white shadow transition-all",
                reduceMotion ? "left-[26px]" : "left-0.5"
              )} />
            </button>
          </div>

          <div>
            <div className="flex items-center justify-between mb-2">
              <label className="text-sm text-slate-600 font-medium">Rehberlik Yoğunluğu</label>
              <span className="text-xs text-slate-400">{["Minimum", "Normal", "Detaylı"][guidanceLevel]}</span>
            </div>
            <input
              type="range"
              min={0}
              max={2}
              value={guidanceLevel}
              onChange={(e) => setGuidanceLevel(Number(e.target.value))}
              className="w-full accent-[#4A6FA5]"
            />
            <p className="text-[10px] text-slate-300 mt-1">
              Rehberlik yoğunluğu, ipuçlarının ne kadar detaylı sunulacağını belirler.
            </p>
          </div>
        </div>
      </motion.div>

      {/* Camera Notice */}
      <motion.div initial="hidden" animate="visible" variants={fadeIn} transition={{ delay: 0.3 }} className="p-6 rounded-2xl bg-amber-50 border border-amber-100">
        <div className="flex items-center gap-2 mb-3">
          <Eye className="w-5 h-5 text-amber-600" />
          <h2 className="text-base font-bold text-amber-800">Kamera Özelliği (İsteğe Bağlı)</h2>
        </div>
        <p className="text-sm text-amber-700 leading-relaxed mb-3">
          Kamera tabanlı odak sinyalleri varsayılan olarak kapalıdır. Bu özellik yalnızca
          açık onayınla etkinleştirilebilir ve hiçbir zaman görüntü kaydı yapılmaz.
        </p>
        <div className="flex items-center gap-2 px-4 py-2.5 bg-white rounded-xl border border-amber-200">
          <div className="w-3 h-3 rounded-full bg-red-400" />
          <span className="text-sm text-amber-700 font-medium">Kamera: Kapalı</span>
          <span className="text-xs text-amber-500 ml-auto">Varsayılan olarak devre dışı</span>
        </div>
        <p className="text-[10px] text-amber-500 mt-3">
          💡 Neden soruyoruz: Kamera tabanlı odak sinyalleri, öğrenme deneyimini iyileştirmek için
          isteğe bağlı olarak kullanılabilir. Hiçbir durumda gözetim aracı olarak kullanılmaz.
        </p>
      </motion.div>

      {/* Save */}
      <div className="flex justify-end">
        <button className="px-8 py-3 bg-[#4A6FA5] text-white font-semibold rounded-xl hover:bg-[#3B5998] transition-colors shadow-lg shadow-blue-500/20">
          Tercihleri Kaydet
        </button>
      </div>
    </div>
  );
}
