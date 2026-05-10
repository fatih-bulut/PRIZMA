"use client";

import React from "react";
import { motion } from "framer-motion";
import { Mail, MapPin, Phone, Send } from "lucide-react";

const fadeIn = { hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } };

export default function ContactPage() {
  return (
    <main>
      <section className="relative pt-32 pb-20 gradient-bg-hero overflow-hidden">
        <div className="absolute inset-0 grid-pattern opacity-30" />
        <div className="container-custom relative text-center">
          <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-4xl md:text-5xl font-extrabold text-white mb-6">
            İletişim
          </motion.h1>
          <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="text-lg text-white/60 max-w-xl mx-auto">
            Sorularınız, önerileriniz veya iş birliği talepleriniz için bize ulaşın.
          </motion.p>
        </div>
        <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-white to-transparent" />
      </section>

      <section className="section-padding">
        <div className="container-custom">
          <div className="grid lg:grid-cols-2 gap-16">
            {/* Form */}
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeIn}>
              <h2 className="text-2xl font-bold text-[#0F1729] mb-6">Bize Yazın</h2>
              <form className="space-y-5" onSubmit={(e) => e.preventDefault()}>
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs text-slate-500 mb-1.5 block">Ad Soyad</label>
                    <input type="text" placeholder="Adınız" className="w-full px-4 py-3 text-sm border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#4A6FA5]/20 focus:border-[#4A6FA5]" />
                  </div>
                  <div>
                    <label className="text-xs text-slate-500 mb-1.5 block">E-posta</label>
                    <input type="email" placeholder="E-posta adresiniz" className="w-full px-4 py-3 text-sm border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#4A6FA5]/20 focus:border-[#4A6FA5]" />
                  </div>
                </div>
                <div>
                  <label className="text-xs text-slate-500 mb-1.5 block">Konu</label>
                  <select className="w-full px-4 py-3 text-sm border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#4A6FA5]/20 focus:border-[#4A6FA5] bg-white">
                    <option>Genel Bilgi</option>
                    <option>İş Birliği</option>
                    <option>Teknik Destek</option>
                    <option>Basın</option>
                  </select>
                </div>
                <div>
                  <label className="text-xs text-slate-500 mb-1.5 block">Mesajınız</label>
                  <textarea placeholder="Mesajınızı yazın..." rows={5} className="w-full px-4 py-3 text-sm border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#4A6FA5]/20 focus:border-[#4A6FA5] resize-none" />
                </div>
                <button type="submit" className="flex items-center gap-2 px-8 py-3.5 bg-[#4A6FA5] text-white font-semibold rounded-xl hover:bg-[#3B5998] transition-colors shadow-lg shadow-blue-500/20">
                  <Send className="w-4 h-4" />
                  Gönder
                </button>
              </form>
            </motion.div>

            {/* Contact Info */}
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeIn} transition={{ delay: 0.2 }}>
              <h2 className="text-2xl font-bold text-[#0F1729] mb-6">İletişim Bilgileri</h2>
              <div className="space-y-4">
                {[
                  { icon: Mail, title: "E-posta", value: "info@prizma.app" },
                  { icon: Phone, title: "Telefon", value: "+90 (212) 123 45 67" },
                  { icon: MapPin, title: "Adres", value: "İstanbul, Türkiye" },
                ].map((c) => (
                  <div key={c.title} className="flex items-start gap-4 p-5 rounded-2xl bg-slate-50 border border-slate-100">
                    <div className="w-10 h-10 rounded-xl bg-[#4A6FA5]/10 flex items-center justify-center shrink-0">
                      <c.icon className="w-5 h-5 text-[#4A6FA5]" />
                    </div>
                    <div>
                      <div className="text-sm font-semibold text-[#0F1729]">{c.title}</div>
                      <div className="text-sm text-slate-500 mt-0.5">{c.value}</div>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </main>
  );
}
