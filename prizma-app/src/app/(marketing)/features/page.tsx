"use client";

import React from "react";
import { motion } from "framer-motion";
import { Brain, MessageCircle, BarChart3, HeartHandshake, Layers, Lock, Target, BookOpen, Users, Shield, Zap, CheckCircle2 } from "lucide-react";

const fadeIn = { hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } };
const stagger = { hidden: {}, visible: { transition: { staggerChildren: 0.1 } } };

const features = [
  {
    icon: Brain, title: "Adaptif Öğrenme Motoru", description: "Öğrencinin performansına göre zorluk seviyesini ve içerik sunumunu dinamik olarak ayarlar.",
    details: ["Otomatik zorluk ayarı", "Kişisel öğrenme rotası", "Performansa dayalı öneriler"],
  },
  {
    icon: MessageCircle, title: "Sokratik AI Asistan", description: "Doğrudan cevap vermek yerine öğrenciyi düşünmeye teşvik eden kademeli ipuçları sunar.",
    details: ["4 seviye ipucu derinliği", "Konu hatırlatma", "Basitleştirilmiş açıklamalar"],
  },
  {
    icon: Layers, title: "5 Adaptif Arayüz Modu", description: "Her öğrencinin konfor alanına uyum sağlayan beş farklı görüntüleme modu.",
    details: ["Standart", "Odak", "Kolay Okuma", "Düşük Uyaran", "Rehberli"],
  },
  {
    icon: BarChart3, title: "Pedagojik İçgörüler", description: "Öğretmenlere ham veri değil, anlamlı ve eyleme dönüştürülebilir bilgiler sunar.",
    details: ["Zorlanma haritası", "İpucu talep trendleri", "Müdahale önerileri"],
  },
  {
    icon: HeartHandshake, title: "Veli Destek Paneli", description: "Ailelere çocuklarının öğrenme sürecini gizlilik odaklı özetlerle aktarır.",
    details: ["Haftalık özetler", "Güçlü/destek alanları", "Ev desteği önerileri"],
  },
  {
    icon: Lock, title: "Gizlilik Katmanı", description: "Tüm veriler etik kurallar çerçevesinde işlenir. Gözetim değil, destek odaklı mimari.",
    details: ["Veri minimizasyonu", "Rol bazlı erişim", "Açıklanabilir AI"],
  },
];

export default function FeaturesPage() {
  return (
    <main>
      <section className="relative pt-32 pb-20 gradient-bg-hero overflow-hidden">
        <div className="absolute inset-0 grid-pattern opacity-30" />
        <div className="container-custom relative text-center">
          <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-white mb-6">
            Özellikler
          </motion.h1>
          <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="text-lg text-white/60 max-w-2xl mx-auto">
            PRIZMA&apos;nın güçlü özellik setini keşfedin.
          </motion.p>
        </div>
        <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-white to-transparent" />
      </section>

      <section className="section-padding">
        <div className="container-custom">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger} className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((f) => (
              <motion.div key={f.title} variants={fadeIn} className="p-7 rounded-2xl bg-white border border-slate-100 shadow-sm hover:shadow-lg transition-shadow">
                <div className="w-12 h-12 rounded-xl bg-[#0F1729] flex items-center justify-center mb-5">
                  <f.icon className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-lg font-bold text-[#0F1729] mb-2">{f.title}</h3>
                <p className="text-sm text-slate-500 mb-4">{f.description}</p>
                <ul className="space-y-2">
                  {f.details.map((d) => (
                    <li key={d} className="flex items-center gap-2 text-sm text-slate-600">
                      <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                      {d}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>
    </main>
  );
}
