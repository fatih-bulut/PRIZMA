"use client";

// ============================================================
// PRIZMA — Design System Showcase
// ============================================================

import React from "react";
import { CheckCircle2, AlertTriangle, Info, XCircle, Lightbulb, ArrowRight, Loader2 } from "lucide-react";

export default function DesignSystemPage() {
  return (
    <div className="max-w-5xl mx-auto space-y-12">
      <div>
        <h1 className="text-3xl font-bold text-[#0F1729]">Tasarım Sistemi</h1>
        <p className="text-sm text-slate-400 mt-1">PRIZMA&apos;nın görsel dili, tokenları ve bileşen örnekleri</p>
      </div>

      {/* Colors */}
      <section>
        <h2 className="text-xl font-bold text-[#0F1729] mb-4">Renkler</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
          {[
            { name: "Navy", value: "#0F1729", text: "text-white" },
            { name: "Navy Light", value: "#1A2744", text: "text-white" },
            { name: "Steel", value: "#4A6FA5", text: "text-white" },
            { name: "Steel Light", value: "#6B8FC5", text: "text-white" },
            { name: "Accent", value: "#F59E0B", text: "text-white" },
            { name: "Accent Light", value: "#FCD34D", text: "text-slate-800" },
            { name: "Success", value: "#10B981", text: "text-white" },
            { name: "Warning", value: "#F59E0B", text: "text-white" },
            { name: "Error", value: "#EF4444", text: "text-white" },
            { name: "Info", value: "#3B82F6", text: "text-white" },
            { name: "Surface", value: "#F8FAFC", text: "text-slate-800" },
            { name: "Border", value: "#E2E8F0", text: "text-slate-800" },
          ].map((color) => (
            <div key={color.name} className="overflow-hidden rounded-xl border border-slate-100">
              <div className={`h-20 ${color.text} flex items-end p-3`} style={{ backgroundColor: color.value }}>
                <span className="text-xs font-semibold">{color.name}</span>
              </div>
              <div className="p-2 bg-white text-center text-[10px] font-mono text-slate-500">{color.value}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Typography */}
      <section>
        <h2 className="text-xl font-bold text-[#0F1729] mb-4">Tipografi</h2>
        <div className="p-6 rounded-2xl bg-white border border-slate-100 space-y-4">
          <div className="text-6xl font-extrabold text-[#0F1729]">Display</div>
          <div className="text-4xl font-bold text-[#0F1729]">Heading 1</div>
          <div className="text-3xl font-bold text-[#0F1729]">Heading 2</div>
          <div className="text-2xl font-bold text-[#0F1729]">Heading 3</div>
          <div className="text-xl font-semibold text-[#0F1729]">Heading 4</div>
          <div className="text-lg font-medium text-slate-700">Body Large</div>
          <div className="text-base text-slate-600">Body — Plus Jakarta Sans, the primary typeface of PRIZMA.</div>
          <div className="text-sm text-slate-500">Body Small — Used for descriptions and secondary information.</div>
          <div className="text-xs text-slate-400">Caption — Smallest text size for labels and metadata.</div>
        </div>
      </section>

      {/* Spacing */}
      <section>
        <h2 className="text-xl font-bold text-[#0F1729] mb-4">Boşluk (8px Grid)</h2>
        <div className="flex items-end gap-2">
          {[4, 8, 12, 16, 20, 24, 32, 40, 48, 64].map((size) => (
            <div key={size} className="flex flex-col items-center gap-1">
              <div className="bg-[#4A6FA5] rounded" style={{ width: size, height: size }} />
              <span className="text-[10px] text-slate-400">{size}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Shadows */}
      <section>
        <h2 className="text-xl font-bold text-[#0F1729] mb-4">Gölgeler</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {[
            { name: "SM", style: "shadow-sm" },
            { name: "MD", style: "shadow-md" },
            { name: "LG", style: "shadow-lg" },
            { name: "XL", style: "shadow-xl" },
          ].map((s) => (
            <div key={s.name} className={`p-6 rounded-2xl bg-white border border-slate-100 ${s.style} text-center`}>
              <span className="text-sm font-semibold text-slate-600">{s.name}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Borders / Radii */}
      <section>
        <h2 className="text-xl font-bold text-[#0F1729] mb-4">Köşe Radüsleri</h2>
        <div className="flex items-end gap-4">
          {[
            { name: "SM", radius: "6px" },
            { name: "MD", radius: "8px" },
            { name: "LG", radius: "12px" },
            { name: "XL", radius: "16px" },
            { name: "2XL", radius: "24px" },
            { name: "Full", radius: "9999px" },
          ].map((r) => (
            <div key={r.name} className="flex flex-col items-center gap-2">
              <div className="w-16 h-16 bg-[#4A6FA5]/10 border-2 border-[#4A6FA5]" style={{ borderRadius: r.radius }} />
              <span className="text-[10px] text-slate-400">{r.name}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Buttons */}
      <section>
        <h2 className="text-xl font-bold text-[#0F1729] mb-4">Butonlar</h2>
        <div className="flex flex-wrap gap-3">
          <button className="px-6 py-2.5 bg-[#4A6FA5] text-white font-semibold text-sm rounded-xl hover:bg-[#3B5998] transition-colors">
            Primary
          </button>
          <button className="px-6 py-2.5 bg-[#0F1729] text-white font-semibold text-sm rounded-xl hover:bg-[#1A2744] transition-colors">
            Dark
          </button>
          <button className="px-6 py-2.5 border border-slate-200 text-slate-600 font-semibold text-sm rounded-xl hover:bg-slate-50 transition-colors">
            Outline
          </button>
          <button className="px-6 py-2.5 text-[#4A6FA5] font-semibold text-sm rounded-xl hover:bg-[#4A6FA5]/5 transition-colors">
            Ghost
          </button>
          <button className="px-6 py-2.5 bg-emerald-500 text-white font-semibold text-sm rounded-xl hover:bg-emerald-600 transition-colors">
            Success
          </button>
          <button className="px-6 py-2.5 bg-red-500 text-white font-semibold text-sm rounded-xl hover:bg-red-600 transition-colors">
            Danger
          </button>
          <button className="flex items-center gap-2 px-6 py-2.5 bg-[#4A6FA5] text-white font-semibold text-sm rounded-xl" disabled>
            <Loader2 className="w-4 h-4 animate-spin" />
            Yükleniyor
          </button>
          <button className="flex items-center gap-2 px-6 py-2.5 bg-[#4A6FA5] text-white font-semibold text-sm rounded-xl">
            Devam Et
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </section>

      {/* Badges */}
      <section>
        <h2 className="text-xl font-bold text-[#0F1729] mb-4">Rozetler</h2>
        <div className="flex flex-wrap gap-3">
          <span className="badge badge-success">Tamamlandı</span>
          <span className="badge badge-warning">Devam Ediyor</span>
          <span className="badge badge-error">Gecikmiş</span>
          <span className="badge badge-info">Yeni</span>
          <span className="badge badge-neutral">Bekliyor</span>
        </div>
      </section>

      {/* Cards */}
      <section>
        <h2 className="text-xl font-bold text-[#0F1729] mb-4">Kartlar</h2>
        <div className="grid md:grid-cols-3 gap-4">
          <div className="card-surface p-6">
            <h3 className="text-sm font-bold text-[#0F1729] mb-2">Hover Kartı</h3>
            <p className="text-xs text-slate-500">Bu kart hover ile yükselir ve gölge kazanır.</p>
          </div>
          <div className="card-surface-static p-6">
            <h3 className="text-sm font-bold text-[#0F1729] mb-2">Statik Kart</h3>
            <p className="text-xs text-slate-500">Bu kart hover animasyonu olmadan durur.</p>
          </div>
          <div className="p-6 rounded-xl bg-gradient-to-br from-[#0F1729] to-[#243354] text-white">
            <h3 className="text-sm font-bold mb-2">Koyu Kart</h3>
            <p className="text-xs text-white/60">Koyu tema kart örneği.</p>
          </div>
        </div>
      </section>

      {/* Alerts */}
      <section>
        <h2 className="text-xl font-bold text-[#0F1729] mb-4">Uyarılar</h2>
        <div className="space-y-3">
          {[
            { icon: CheckCircle2, label: "Başarılı", desc: "İşlem başarıyla tamamlandı.", bg: "bg-emerald-50", border: "border-emerald-200", color: "text-emerald-600", iconColor: "text-emerald-500" },
            { icon: AlertTriangle, label: "Uyarı", desc: "Dikkat edilmesi gereken bir durum var.", bg: "bg-amber-50", border: "border-amber-200", color: "text-amber-600", iconColor: "text-amber-500" },
            { icon: XCircle, label: "Hata", desc: "Bir sorun oluştu, lütfen tekrar deneyin.", bg: "bg-red-50", border: "border-red-200", color: "text-red-600", iconColor: "text-red-500" },
            { icon: Info, label: "Bilgi", desc: "Bilginize: Bu bir bilgilendirme mesajıdır.", bg: "bg-blue-50", border: "border-blue-200", color: "text-blue-600", iconColor: "text-blue-500" },
          ].map((alert) => (
            <div key={alert.label} className={`flex items-start gap-3 p-4 rounded-xl ${alert.bg} border ${alert.border}`}>
              <alert.icon className={`w-5 h-5 ${alert.iconColor} shrink-0 mt-0.5`} />
              <div>
                <div className={`text-sm font-semibold ${alert.color}`}>{alert.label}</div>
                <p className={`text-xs ${alert.color} opacity-80`}>{alert.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Skeleton */}
      <section>
        <h2 className="text-xl font-bold text-[#0F1729] mb-4">Yükleme Skeleton</h2>
        <div className="p-6 rounded-2xl bg-white border border-slate-100 space-y-4">
          <div className="skeleton h-6 w-48" />
          <div className="skeleton h-4 w-full" />
          <div className="skeleton h-4 w-3/4" />
          <div className="flex gap-4">
            <div className="skeleton h-24 w-24 rounded-xl" />
            <div className="flex-1 space-y-3">
              <div className="skeleton h-4 w-full" />
              <div className="skeleton h-4 w-2/3" />
            </div>
          </div>
        </div>
      </section>

      {/* Input */}
      <section>
        <h2 className="text-xl font-bold text-[#0F1729] mb-4">Form Kontrolleri</h2>
        <div className="grid md:grid-cols-2 gap-4">
          <div>
            <label className="text-xs text-slate-500 mb-1.5 block">Metin Girişi</label>
            <input type="text" placeholder="Bir değer girin..." className="w-full px-4 py-2.5 text-sm border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#4A6FA5]/20 focus:border-[#4A6FA5]" />
          </div>
          <div>
            <label className="text-xs text-slate-500 mb-1.5 block">Seçim</label>
            <select className="w-full px-4 py-2.5 text-sm border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#4A6FA5]/20 focus:border-[#4A6FA5] bg-white">
              <option>Seçenek 1</option>
              <option>Seçenek 2</option>
              <option>Seçenek 3</option>
            </select>
          </div>
          <div className="md:col-span-2">
            <label className="text-xs text-slate-500 mb-1.5 block">Uzun Metin</label>
            <textarea placeholder="Notunuzu girin..." className="w-full px-4 py-2.5 text-sm border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#4A6FA5]/20 focus:border-[#4A6FA5] h-24 resize-none" />
          </div>
        </div>
      </section>
    </div>
  );
}
