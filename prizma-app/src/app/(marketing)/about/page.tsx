"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { Target, Heart, Shield, Users, BookOpen, Lightbulb, Award, Globe } from "lucide-react";

const fadeIn = { hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } };
const stagger = { hidden: {}, visible: { transition: { staggerChildren: 0.1 } } };

export default function AboutPage() {
  return (
    <main>
      {/* Hero */}
      <section className="relative pt-32 pb-20 gradient-bg-hero overflow-hidden">
        <div className="absolute inset-0 grid-pattern opacity-30" />
        <div className="container-custom relative text-center">
          <motion.div initial="hidden" animate="visible" variants={stagger}>
            <motion.h1 variants={fadeIn} className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-white mb-6">
              PRIZMA Hakkında
            </motion.h1>
            <motion.p variants={fadeIn} className="text-lg text-white/60 max-w-2xl mx-auto leading-relaxed">
              Her öğrencinin bireysel öğrenme yolculuğunu destekleyen, etik ve gizlilik odaklı
              bir yapay zeka eğitim platformu.
            </motion.p>
          </motion.div>
        </div>
        <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-white to-transparent" />
      </section>

      {/* Mission */}
      <section className="section-padding">
        <div className="container-custom">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger}>
              <motion.h2 variants={fadeIn} className="text-3xl font-bold text-[#0F1729] mb-4">Misyonumuz</motion.h2>
              <motion.p variants={fadeIn} className="text-slate-500 leading-relaxed mb-6">
                PRIZMA, &apos;her öğrenci aynı hızda öğrenir&apos; varsayımını sorgulamak için doğdu.
                Eğitimi kişiselleştirirken, gizliliği ve etik değerleri ön planda tutarak, gerçekten
                destekleyici bir öğrenme ortamı yaratmayı hedefliyoruz.
              </motion.p>
              <motion.p variants={fadeIn} className="text-slate-500 leading-relaxed">
                Yapay zekayı öğrenmenin yerine koymaktan değil, öğrenme sürecini desteklemekten
                yanayız. PRIZMA cevap vermez, düşünmeyi öğretir.
              </motion.p>
            </motion.div>
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeIn}
              className="relative h-80 rounded-2xl bg-gradient-to-br from-[#4A6FA5]/10 to-[#F59E0B]/10 flex items-center justify-center border border-slate-100"
            >
              <div className="relative w-32 h-32">
                <Image src="/logo.png" alt="PRIZMA" fill className="object-contain" />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="section-padding bg-slate-50/50">
        <div className="container-custom">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger} className="text-center mb-16">
            <motion.h2 variants={fadeIn} className="text-3xl font-bold text-[#0F1729] mb-4">Değerlerimiz</motion.h2>
            <motion.p variants={fadeIn} className="text-slate-500 max-w-xl mx-auto">
              Her tasarım kararımızın arkasında bu ilkeler var.
            </motion.p>
          </motion.div>

          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger} className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: Heart, title: "Empati Odaklı", description: "Her öğrencinin farklı olduğunu biliyor, buna göre tasarlıyoruz." },
              { icon: Shield, title: "Gizlilik Öncelikli", description: "Veri toplamayı minimize eder, gözetim aracı olmayı reddederiz." },
              { icon: Lightbulb, title: "Açıklanabilirlik", description: "AI kararlarının her biri kullanıcıya şeffaf bir şekilde açıklanır." },
              { icon: Globe, title: "Kapsayıcılık", description: "Farklı öğrenme tarzları, diller ve erişilebilirlik ihtiyaçlarını destekleriz." },
            ].map((v) => (
              <motion.div key={v.title} variants={fadeIn} className="p-6 rounded-2xl bg-white border border-slate-100 shadow-sm text-center">
                <div className="w-12 h-12 mx-auto rounded-xl bg-[#4A6FA5]/10 flex items-center justify-center mb-4">
                  <v.icon className="w-6 h-6 text-[#4A6FA5]" />
                </div>
                <h3 className="text-base font-bold text-[#0F1729] mb-2">{v.title}</h3>
                <p className="text-sm text-slate-500">{v.description}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Team Placeholder */}
      <section className="section-padding">
        <div className="container-custom text-center">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger}>
            <motion.h2 variants={fadeIn} className="text-3xl font-bold text-[#0F1729] mb-4">Ekibimiz</motion.h2>
            <motion.p variants={fadeIn} className="text-slate-500 max-w-xl mx-auto mb-12">
              Eğitim teknolojileri, yapay zeka ve kullanıcı deneyimi alanlarında deneyimli bir ekip.
            </motion.p>
            <motion.div variants={fadeIn} className="grid md:grid-cols-3 gap-6">
              {[
                { name: "Bilgi Birikimi", role: "Eğitim + Teknoloji" },
                { name: "Etik Yaklaşım", role: "Gizlilik + Güven" },
                { name: "Kullanıcı Odaklılık", role: "Tasarım + Erişilebilirlik" },
              ].map((member) => (
                <div key={member.name} className="p-8 rounded-2xl bg-slate-50 border border-slate-100">
                  <div className="w-16 h-16 mx-auto rounded-full bg-[#4A6FA5]/10 flex items-center justify-center mb-4">
                    <Award className="w-8 h-8 text-[#4A6FA5]" />
                  </div>
                  <h3 className="text-base font-bold text-[#0F1729]">{member.name}</h3>
                  <p className="text-sm text-slate-400 mt-1">{member.role}</p>
                </div>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </section>
    </main>
  );
}
