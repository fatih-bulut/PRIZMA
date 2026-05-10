"use client";

// ============================================================
// PRIZMA — Landing Page Sections
// All marketing sections combined for the homepage
// ============================================================

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  Brain,
  Target,
  BookOpen,
  Shield,
  Users,
  GraduationCap,
  Lightbulb,
  BarChart3,
  Eye,
  Smartphone,
  Accessibility,
  MessageCircle,
  ArrowRight,
  CheckCircle2,
  Layers,
  Compass,
  Moon,
  Layout,
  HeartHandshake,
  Lock,
  Monitor,
  Zap,
  Star,
  Quote,
} from "lucide-react";

// ---- Shared animation variant ----
const fadeInUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0 },
};

const staggerContainer = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.1 },
  },
};

// ============================================================
// Section: What is PRIZMA?
// ============================================================
export function ValueSection() {
  const values = [
    {
      icon: Brain,
      title: "Adaptif Öğrenme",
      description:
        "Her öğrencinin hızına ve tarzına uyum sağlayan akıllı arayüz. Tek kalıp yok, bireysel yolculuklar var.",
      color: "from-blue-500 to-cyan-400",
    },
    {
      icon: MessageCircle,
      title: "Sokratik Rehberlik",
      description:
        "Yapay zeka doğrudan cevap vermez; doğru soruları sorarak öğrencinin kendi keşfini yönlendirir.",
      color: "from-amber-500 to-orange-400",
    },
    {
      icon: Eye,
      title: "Öğretmen Görünürlüğü",
      description:
        "Öğretmenler, sınıfın nerede zorlandığını pedagojik içgörülerle görür. Ham veri değil, anlamlı bilgi.",
      color: "from-emerald-500 to-teal-400",
    },
    {
      icon: Shield,
      title: "Gizlilik Öncelikli",
      description:
        "Öğrenci verileri hassasiyetle korunur. Gözetim değil, destekleyici görünürlük ilkesiyle çalışır.",
      color: "from-purple-500 to-violet-400",
    },
  ];

  return (
    <section className="section-padding bg-white relative overflow-hidden">
      <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-[0.02] mix-blend-multiply" />
      <div className="container-custom relative z-10">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={staggerContainer}
          className="text-left mb-20"
        >
          <motion.div variants={fadeInUp} className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-blue-50 border border-blue-100 mb-8 shadow-sm">
            <Lightbulb className="w-5 h-5 text-blue-600" />
            <span className="text-sm text-blue-900 font-bold tracking-wide uppercase">Platform Hakkında</span>
          </motion.div>
          <motion.h2 variants={fadeInUp} className="text-4xl md:text-5xl lg:text-7xl font-black text-slate-900 tracking-tighter mb-8">
            PRIZMA Nedir?
          </motion.h2>
          <motion.p variants={fadeInUp} className="text-2xl text-slate-500 max-w-4xl leading-relaxed font-medium">
            Öğrenmeyi kişiselleştiren, öğretmeni güçlendiren ve aileyi sürece dahil eden
            yapay zeka destekli adaptif eğitim platformu.
          </motion.p>
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          variants={staggerContainer}
          className="grid md:grid-cols-2 xl:grid-cols-4 gap-8"
        >
          {values.map((item) => (
            <motion.div
              key={item.title}
              variants={fadeInUp}
              className="group relative p-8 lg:p-10 rounded-[2rem] bg-slate-50 border border-slate-100 hover:bg-white hover:border-blue-100 hover:shadow-[0_20px_40px_rgba(0,0,0,0.06)] transition-all duration-300 hover:-translate-y-1"
            >
              <div
                className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${item.color} flex items-center justify-center mb-6 shadow-md`}
              >
                <item.icon className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-slate-900 mb-4 tracking-tight">{item.title}</h3>
              <p className="text-base text-slate-600 leading-relaxed font-medium">{item.description}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

// ============================================================
// Section: Core Modules
// ============================================================
export function ModulesSection() {
  const modules = [
    {
      icon: Brain,
      title: "Adaptif Motor",
      description: "Öğrencinin performansına göre zorluk seviyesini, içerik sunumunu ve arayüz modunu dinamik olarak ayarlar.",
      features: ["Otomatik zorluk ayarı", "Arayüz modu önerileri", "Kişisel öğrenme rotası"],
      bgColor: "bg-blue-50",
    },
    {
      icon: MessageCircle,
      title: "Sokratik AI Asistan",
      description: "Doğrudan cevap vermek yerine, öğrenciyi düşünmeye teşvik eden ipuçları ve sorular sunar.",
      features: ["Kademeli ipucu sistemi", "Konu hatırlatma", "Basitleştirilmiş açıklamalar"],
      bgColor: "bg-indigo-50",
    },
    {
      icon: BarChart3,
      title: "Pedagojik İçgörüler",
      description: "Öğretmenlere sınıf düzeyinde anlamlı veriler sunar. Ham log değil, eyleme dönüştürülebilir öneriler.",
      features: ["Zorlanma haritası", "İpucu trendleri", "Müdahale önerileri"],
      bgColor: "bg-emerald-50",
    },
    {
      icon: HeartHandshake,
      title: "Veli Desteği",
      description: "Ailelere çocuklarının öğrenme sürecini gizlilik odaklı, destekleyici özetlerle aktarır.",
      features: ["Haftalık özetler", "Ev desteği önerileri", "Öğretmen notları"],
      bgColor: "bg-rose-50",
    },
    {
      icon: Layers,
      title: "Adaptif Arayüz",
      description: "5 farklı görüntüleme modu ile her öğrencinin konfor alanına uyum sağlar.",
      features: ["Odak modu", "Kolay okuma", "Düşük uyaran", "Rehberli mod"],
      bgColor: "bg-amber-50",
    },
    {
      icon: Lock,
      title: "Gizlilik Katmanı",
      description: "Tüm veriler etik kurallar çerçevesinde işlenir. Gözetim değil, destek odaklı mimari.",
      features: ["Veri minimizasyonu", "Rol bazlı erişim", "Şeffaf politikalar"],
      bgColor: "bg-slate-50",
    },
  ];

  return (
    <section className="section-padding bg-slate-50 relative overflow-hidden" id="moduller">
      <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-[0.03] mix-blend-multiply pointer-events-none" />
      
      <div className="container-custom relative z-10">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={staggerContainer}
          className="text-left mb-20"
        >
          <motion.div variants={fadeInUp} className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white shadow-sm border border-slate-200 mb-8">
            <Zap className="w-5 h-5 text-amber-500" />
            <span className="text-sm text-slate-800 font-bold uppercase tracking-wide">Temel Modüller</span>
          </motion.div>
          <motion.h2 variants={fadeInUp} className="text-4xl md:text-5xl lg:text-7xl font-black text-slate-900 tracking-tighter mb-8">
            Eksiksiz Öğrenme Ekosistemi
          </motion.h2>
          <motion.p variants={fadeInUp} className="text-2xl text-slate-500 max-w-4xl font-medium leading-relaxed">
            PRIZMA&apos;nın her modülü, öğrenme sürecinin farklı bir boyutunu desteklemek için tasarlandı.
          </motion.p>
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          variants={staggerContainer}
          className="grid md:grid-cols-2 xl:grid-cols-3 gap-8"
        >
          {modules.map((mod) => (
            <motion.div
              key={mod.title}
              variants={fadeInUp}
              className="group p-8 lg:p-10 rounded-[2rem] bg-white border border-slate-100 hover:border-blue-200 shadow-sm hover:shadow-[0_20px_40px_rgba(0,0,0,0.06)] transition-all duration-300"
            >
              <div className={`w-16 h-16 rounded-2xl ${mod.bgColor} flex items-center justify-center mb-6 shadow-sm`}>
                <mod.icon className="w-8 h-8 text-blue-600" />
              </div>
              <h3 className="text-2xl font-bold text-slate-900 mb-4 tracking-tight">{mod.title}</h3>
              <p className="text-base text-slate-600 leading-relaxed mb-6 font-medium">{mod.description}</p>
              <ul className="space-y-4">
                {mod.features.map((f) => (
                  <li key={f} className="flex items-center gap-3 text-sm font-semibold text-slate-700">
                    <CheckCircle2 className="w-5 h-5 text-blue-500 shrink-0" />
                    {f}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

// ============================================================
// Section: Role-Based Value
// ============================================================
export function RolesSection() {
  const roles = [
    {
      icon: GraduationCap,
      role: "Öğrenci",
      title: "Kendi Hızında Öğren",
      description:
        "Adaptif arayüz ile kendi öğrenme tarzına uygun görevler, ipuçları ve ilerleme takibi. Sınavda değil, yolculukta odaklan.",
      features: [
        "Kişisel görev listesi",
        "Kademeli ipucu sistemi",
        "Odak ve kolay okuma modları",
        "İlerleme göstergeleri",
      ],
      color: "from-blue-500 to-cyan-500",
      bgColor: "bg-blue-50 border-blue-100",
      link: "/app/student/dashboard",
    },
    {
      icon: Users,
      role: "Öğretmen",
      title: "Sınıfını Tanı, Doğru Müdahale Et",
      description:
        "Zorlanma alanlarını, ipucu trendlerini ve sınıf performansını pedagojik içgörülerle gör. Gözetim değil, rehberlik.",
      features: [
        "Sınıf performans özeti",
        "Zorlanma haritası",
        "Müdahale önerileri",
        "Görev yönetimi",
      ],
      color: "from-emerald-500 to-teal-500",
      bgColor: "bg-emerald-50 border-emerald-100",
      link: "/app/teacher/dashboard",
    },
    {
      icon: HeartHandshake,
      role: "Veli",
      title: "Çocuğunuzun Yanında Olun",
      description:
        "Çocuğunuzun güçlü ve destek gereken alanlarını, gizlilik odaklı özetlerle takip edin. Baskı değil, destek.",
      features: [
        "Haftalık özet raporu",
        "Güçlü/destek alanları",
        "Öğretmen notları",
        "Ev desteği önerileri",
      ],
      color: "from-purple-500 to-fuchsia-500",
      bgColor: "bg-purple-50 border-purple-100",
      link: "/app/parent/dashboard",
    },
  ];

  return (
    <section className="section-padding relative bg-white border-t border-slate-100">
      <div className="container-custom relative z-10">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={staggerContainer}
          className="text-left mb-20"
        >
          <motion.div variants={fadeInUp} className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-emerald-50 border border-emerald-100 mb-8 shadow-sm">
            <Users className="w-5 h-5 text-emerald-600" />
            <span className="text-sm text-emerald-900 font-bold uppercase tracking-wide">Roller</span>
          </motion.div>
          <motion.h2 variants={fadeInUp} className="text-4xl md:text-5xl lg:text-7xl font-black text-slate-900 tracking-tighter mb-8">
            Herkes İçin Tasarlandı
          </motion.h2>
          <motion.p variants={fadeInUp} className="text-2xl text-slate-500 max-w-4xl font-medium leading-relaxed">
            Öğrenci, öğretmen ve veli — her rolün ihtiyaçlarına özel, güvenli ve destekleyici bir deneyim.
          </motion.p>
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          variants={staggerContainer}
          className="grid lg:grid-cols-3 gap-10"
        >
          {roles.map((r) => (
            <motion.div
              key={r.role}
              variants={fadeInUp}
              className="group relative p-9 lg:p-10 rounded-[2rem] bg-slate-50 border border-slate-100 hover:bg-white shadow-sm hover:shadow-[0_20px_40px_rgba(0,0,0,0.06)] transition-all duration-500 overflow-hidden"
            >
              <div className={`absolute top-0 left-0 right-0 h-2 bg-gradient-to-r ${r.color}`} />
              <div className={`w-16 h-16 rounded-2xl ${r.bgColor} flex items-center justify-center mb-7 border`}>
                <r.icon className="w-8 h-8 text-slate-700 group-hover:scale-110 transition-transform duration-300" />
              </div>
              <span className="text-sm font-bold text-slate-400 uppercase tracking-wider">{r.role}</span>
              <h3 className="text-3xl font-extrabold text-slate-900 mt-2 mb-4 tracking-tight">{r.title}</h3>
              <p className="text-lg text-slate-600 leading-relaxed mb-7 font-medium">{r.description}</p>
              <ul className="space-y-4 mb-8">
                {r.features.map((f) => (
                  <li key={f} className="flex items-center gap-3 text-sm font-semibold text-slate-700">
                    <CheckCircle2 className={`w-5 h-5 shrink-0 bg-gradient-to-r ${r.color} bg-clip-text text-transparent`} />
                    {f}
                  </li>
                ))}
              </ul>
              <Link
                href={r.link}
                className={`inline-flex items-center gap-2 text-base font-bold bg-gradient-to-r ${r.color} bg-clip-text text-transparent group-hover:gap-3 transition-all`}
              >
                Paneli İncele
                <ArrowRight className="w-5 h-5 text-blue-600 group-hover:translate-x-1 transition-transform" />
              </Link>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

// ============================================================
// Section: Adaptive UI Showcase
// ============================================================
export function AdaptiveShowcase() {
  const modes = [
    {
      icon: Layout,
      name: "Standart",
      description: "Tam deneyim, tüm özellikler aktif.",
      preview: "Tam panel görünümü",
    },
    {
      icon: Target,
      name: "Odak",
      description: "Sadeleştirilmiş arayüz, tek göreve konsantrasyon.",
      preview: "Minimal, tek görev odaklı",
    },
    {
      icon: BookOpen,
      name: "Kolay Okuma",
      description: "Daha büyük yazı, artan aralıklar, sakin ritim.",
      preview: "Geniş tipografi, rahat okuma",
    },
    {
      icon: Moon,
      name: "Düşük Uyaran",
      description: "Azaltılmış animasyonlar, yumuşak kontrastlar.",
      preview: "Sakin görsel ortam",
    },
    {
      icon: Compass,
      name: "Rehberli",
      description: "Güçlü ipucu çubuğu, net adımlar, ilerleme mesajları.",
      preview: "Adım adım yönlendirme",
    },
  ];

  return (
    <section className="section-padding bg-slate-50 relative overflow-hidden">
      <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-[0.03] mix-blend-multiply pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-blue-100/50 rounded-full blur-[150px] pointer-events-none" />

      <div className="container-custom relative">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={staggerContainer}
          className="text-center mb-20"
        >
          <motion.div variants={fadeInUp} className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white shadow-sm border border-slate-200 mb-8">
            <Layers className="w-5 h-5 text-purple-600" />
            <span className="text-sm text-slate-800 font-bold tracking-wide uppercase">Adaptif Arayüz</span>
          </motion.div>
          <motion.h2 variants={fadeInUp} className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-slate-900 tracking-tight mb-8">
            Her Öğrenciye Uygun Görünüm
          </motion.h2>
          <motion.p variants={fadeInUp} className="text-xl text-slate-600 max-w-3xl mx-auto leading-relaxed font-medium">
            5 farklı arayüz modu ile her öğrencinin konfor alanına ve ihtiyaçlarına uyum sağlar.
            Öğrenci tercihi her zaman önceliklidir.
          </motion.p>
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          variants={staggerContainer}
          className="grid sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-5 gap-6"
        >
          {modes.map((mode) => (
            <motion.div
              key={mode.name}
              variants={fadeInUp}
              className="group p-8 rounded-3xl bg-white border border-slate-200 shadow-sm hover:shadow-[0_20px_40px_rgba(0,0,0,0.06)] hover:border-blue-200 transition-all duration-300"
            >
              <div className="w-14 h-14 rounded-2xl bg-blue-50 border border-blue-100 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <mode.icon className="w-7 h-7 text-blue-600" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3 tracking-tight">{mode.name}</h3>
              <p className="text-base text-slate-600 mb-6 font-medium leading-relaxed">{mode.description}</p>
              <div className="text-sm font-bold text-blue-700 py-3 px-4 rounded-xl bg-blue-50">{mode.preview}</div>
            </motion.div>
          ))}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
          className="mt-16 flex items-start gap-4 p-8 rounded-3xl bg-amber-50 border border-amber-100 max-w-3xl mx-auto shadow-sm"
        >
          <Lightbulb className="w-8 h-8 text-amber-500 shrink-0 mt-1" />
          <div>
            <h4 className="text-slate-900 text-lg font-extrabold mb-2">Yapay Zeka Destekli Geçiş Önerisi</h4>
            <p className="text-slate-600 text-base leading-relaxed font-medium">
              &quot;Son üç görevde dikkatte dalgalanma fark ettik. Gözünü daha az yoracak <b>Odak Modu</b>&apos;na 
              geçmek ister misin?&quot; gibi şeffaf öneriler sunulur. Otomatik geçişler kullanıcı tarafından onaylanmadıkça uygulanmaz.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

// ============================================================
// Section: Socratic AI
// ============================================================
export function SocraticSection() {
  const steps = [
    {
      level: 1,
      label: "Yönlendirici İpucu",
      example: "\"Paydaları eşitlemen gerektiğini hatırla.\"",
      color: "bg-blue-500",
    },
    {
      level: 2,
      label: "Hatırlatma",
      example: "\"EKOK nedir? Paydalar için EKOK'u bul.\"",
      color: "bg-amber-500",
    },
    {
      level: 3,
      label: "Açıklama",
      example: "\"1/3 + 1/4 → 4/12 + 3/12 = 7/12 olur.\"",
      color: "bg-emerald-500",
    },
    {
      level: 4,
      label: "Sadeleştirme",
      example: "\"Kısaca: Paydaları eşitle → Payları topla → Sadeleştir.\"",
      color: "bg-purple-500",
    },
  ];

  return (
    <section className="section-padding relative overflow-hidden bg-white border-t border-slate-100">
      <div className="container-custom">
        <div className="grid lg:grid-cols-2 gap-20 items-center">
          {/* Left */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={staggerContainer}
          >
            <motion.div variants={fadeInUp} className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-indigo-50 border border-indigo-100 shadow-sm mb-6">
              <Brain className="w-5 h-5 text-indigo-600" />
              <span className="text-sm text-indigo-900 font-bold uppercase tracking-wide">Sokratik Rehberlik</span>
            </motion.div>
            <motion.h2 variants={fadeInUp} className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-slate-900 mb-6 tracking-tight">
              Cevabı Vermez,{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-500 to-purple-600">Düşünmeyi Öğretir</span>
            </motion.h2>
            <motion.p variants={fadeInUp} className="text-xl text-slate-600 font-medium leading-relaxed mb-8">
              PRIZMA&apos;nın AI asistanı, her seferinde daha derinleşen kademeli ipuçlarıyla
              öğrencinin kendi çözümünü bulmasına yardımcı olur. Doğrudan çözüm sunmak yerine,
              düşünme sürecini destekler.
            </motion.p>
            <motion.div variants={fadeInUp} className="space-y-6">
              <div className="flex items-start gap-4">
                <CheckCircle2 className="w-6 h-6 text-indigo-500 mt-0.5 shrink-0" />
                <div>
                  <p className="font-bold text-lg text-slate-900">Kademeli derinlik</p>
                  <p className="text-base text-slate-600 font-medium mt-1">Basit yönlendirmeden detaylı açıklamaya doğru ilerler.</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <CheckCircle2 className="w-6 h-6 text-indigo-500 mt-0.5 shrink-0" />
                <div>
                  <p className="font-bold text-lg text-slate-900">Öğrenci kontrolünde</p>
                  <p className="text-base text-slate-600 font-medium mt-1">&quot;İpucu al&quot;, &quot;Biraz daha sade anlat&quot;, &quot;Konuyu hatırlat&quot; gibi seçenekler.</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <CheckCircle2 className="w-6 h-6 text-indigo-500 mt-0.5 shrink-0" />
                <div>
                  <p className="font-bold text-lg text-slate-900">Şeffaf süreç</p>
                  <p className="text-base text-slate-600 font-medium mt-1">Hangi ipucunun neden sunulduğu her zaman açıklanır.</p>
                </div>
              </div>
            </motion.div>
          </motion.div>

          {/* Right — Hint Steps Visual */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
            variants={staggerContainer}
            className="relative"
          >
            <div className="p-8 rounded-3xl bg-slate-50 border border-slate-200 shadow-lg">
              <div className="flex items-center gap-4 mb-8 pb-6 border-b border-slate-200/60">
                <div className="w-12 h-12 rounded-xl bg-orange-100 flex items-center justify-center shadow-inner">
                  <Lightbulb className="w-6 h-6 text-orange-600" />
                </div>
                <div>
                  <div className="text-lg font-bold text-slate-900">AI İpucu Akışı</div>
                  <div className="text-sm text-slate-500 font-semibold">Örnek Soru: 2/5 + 1/3 = ?</div>
                </div>
              </div>

              <div className="space-y-4">
                {steps.map((step) => (
                  <motion.div
                    key={step.level}
                    variants={fadeInUp}
                    className="flex items-start gap-5 p-5 rounded-2xl bg-white border border-slate-100 shadow-sm hover:border-indigo-100 transition-colors"
                  >
                    <div className={`w-10 h-10 rounded-xl ${step.color} shadow-md flex items-center justify-center shrink-0`}>
                      <span className="text-white text-base font-bold">{step.level}</span>
                    </div>
                    <div>
                      <div className="text-base font-bold text-slate-900 mb-1">{step.label}</div>
                      <p className="text-sm text-slate-600 font-medium italic">{step.example}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

// ============================================================
// Section: Privacy & Trust
// ============================================================
export function PrivacySection() {
  const principles = [
    {
      icon: Lock,
      title: "Veri Minimizasyonu",
      description: "Yalnızca öğrenme deneyimini iyileştirmek için gereken minimum veri toplanır.",
    },
    {
      icon: Shield,
      title: "Rol Bazlı Erişim",
      description: "Her rol yalnızca kendi kapsamındaki verileri görür. Veliler sınıf verisine erişemez.",
    },
    {
      icon: Eye,
      title: "Gözetim Değil, Destek",
      description: "Platform asla bir gözetim aracı olarak konumlanmaz. Amaç, öğrenmeyi desteklemektir.",
    },
    {
      icon: CheckCircle2,
      title: "Açıklanabilir AI",
      description: "Yapay zekanın önerileri her zaman kullanıcıya açıklanır ve gerekçelendirilir.",
    },
  ];

  return (
    <section className="section-padding bg-slate-50 relative border-t border-slate-100">
      <div className="container-custom">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={staggerContainer}
          className="grid lg:grid-cols-2 gap-20 items-center"
        >
          <motion.div variants={staggerContainer}>
            <motion.div variants={fadeInUp} className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-emerald-50 border border-emerald-100 mb-6 shadow-sm">
              <Shield className="w-5 h-5 text-emerald-600" />
              <span className="text-sm text-emerald-900 font-bold uppercase tracking-wide">Gizlilik ve Güven</span>
            </motion.div>
            <motion.h2 variants={fadeInUp} className="text-4xl lg:text-5xl font-extrabold text-slate-900 mb-6 tracking-tight">
              Güven Üzerine İnşa Edildi
            </motion.h2>
            <motion.p variants={fadeInUp} className="text-xl text-slate-600 font-medium leading-relaxed mb-10">
              PRIZMA, öğrenci verilerini en yüksek hassasiyetle korur. Tüm tasarım kararları,
              gizlilik öncelikli ilkeler çerçevesinde alınır.
            </motion.p>

            <motion.div variants={staggerContainer} className="grid sm:grid-cols-2 gap-5">
              {principles.map((p) => (
                <motion.div
                  key={p.title}
                  variants={fadeInUp}
                  className="p-6 rounded-2xl bg-white border border-slate-200 shadow-sm hover:shadow-md transition-shadow"
                >
                  <p.icon className="w-8 h-8 text-emerald-500 mb-4" />
                  <h3 className="text-lg font-bold text-slate-900 mb-2">{p.title}</h3>
                  <p className="text-sm text-slate-600 font-medium leading-relaxed">{p.description}</p>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>

          <motion.div
            variants={fadeInUp}
            className="relative p-10 rounded-[2.5rem] bg-gradient-to-br from-emerald-50 to-teal-50 border border-emerald-100 shadow-[0_20px_40px_rgba(16,185,129,0.08)]"
          >
            <div className="text-center relative z-10">
              <div className="w-24 h-24 mx-auto mb-8 rounded-full bg-white shadow-sm border border-emerald-100 flex items-center justify-center">
                <Shield className="w-12 h-12 text-emerald-500" />
              </div>
              <h3 className="text-3xl font-extrabold text-slate-900 mb-6 tracking-tight">Gizlilik Taahhüdümüz</h3>
              <ul className="text-left space-y-4 max-w-sm mx-auto bg-white p-6 rounded-2xl border border-slate-100 shadow-sm">
                {[
                  "Kamera özellikleri varsayılan olarak kapalıdır",
                  "Ham biyometrik veri öğretmene gösterilmez",
                  "Veli paneli gözetim aracı değildir",
                  "Öğrenci verileri üçüncü taraflarla paylaşılmaz",
                  "AI önerileri her zaman açıklanabilir",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-3 text-base text-slate-700 font-semibold">
                    <CheckCircle2 className="w-6 h-6 text-emerald-500 shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

// ============================================================
// Section: Cross-Device & Accessibility
// ============================================================
export function AccessibilitySection() {
  return (
    <section className="section-padding relative bg-white border-t border-slate-100">
      <div className="container-custom relative z-10">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={staggerContainer}
          className="text-center mb-20"
        >
          <motion.div variants={fadeInUp} className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-cyan-50 border border-cyan-100 mb-8 shadow-sm">
            <Accessibility className="w-5 h-5 text-cyan-600" />
            <span className="text-sm text-cyan-900 font-bold uppercase tracking-wide">Erişilebilirlik</span>
          </motion.div>
          <motion.h2 variants={fadeInUp} className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-slate-900 tracking-tight mb-8">
            Her Cihazda, Her Öğrenci İçin
          </motion.h2>
          <motion.p variants={fadeInUp} className="text-xl text-slate-600 max-w-3xl mx-auto font-medium leading-relaxed">
            PRIZMA, tüm cihazlarda sorunsuz çalışır ve erişilebilirlik standartlarını öncelik olarak benimser.
          </motion.p>
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={staggerContainer}
          className="grid md:grid-cols-3 gap-10"
        >
          {[
            {
              icon: Monitor,
              title: "Çoklu Cihaz Desteği",
              description: "Masaüstü, tablet ve mobil cihazlarda tam uyumlu, duyarlı tasarım.",
            },
            {
              icon: Accessibility,
              title: "WCAG Uyumlu",
              description: "Klavye navigasyonu, ekran okuyucu desteği ve yüksek kontrast modları.",
            },
            {
              icon: Smartphone,
              title: "Çevrimdışı Hazır",
              description: "İnternet bağlantısı sınırlı ortamlarda bile temel görevlere erişim. (Yakında)",
            },
          ].map((item) => (
            <motion.div
              key={item.title}
              variants={fadeInUp}
              className="text-center p-10 rounded-3xl bg-slate-50 border border-slate-100 shadow-sm hover:shadow-[0_15px_30px_rgba(0,0,0,0.06)] hover:bg-white transition-all"
            >
              <div className="w-20 h-20 mx-auto rounded-3xl bg-white shadow-sm border border-slate-100 flex items-center justify-center mb-6">
                <item.icon className="w-9 h-9 text-cyan-600" />
              </div>
              <h3 className="text-2xl font-extrabold text-slate-900 tracking-tight mb-4">{item.title}</h3>
              <p className="text-base text-slate-600 leading-relaxed font-medium">{item.description}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

// ============================================================
// Section: Testimonials
// ============================================================
export function TestimonialsSection() {
  const testimonials = [
    {
      name: "Fatma Öğretmen",
      role: "Matematik Öğretmeni",
      school: "Atatürk Ortaokulu",
      content:
        "PRIZMA sayesinde hangi öğrencimin nerede zorlandığını çok daha hızlı görebiliyorum. Müdahale önerileri gerçekten işe yarıyor.",
      rating: 5,
    },
    {
      name: "Elif Y.",
      role: "7. Sınıf Öğrencisi",
      school: "",
      content:
        "İpucu sistemi harika! Hemen cevabı görmüyorum, önce kendim düşünüyorum. Odak modunda çok daha iyi çalışabiliyorum.",
      rating: 5,
    },
    {
      name: "Mehmet Bey",
      role: "Veli",
      school: "",
      content:
        "Çocuğumun güçlü ve destek gereken alanlarını net bir şekilde görebiliyorum. Baskı yapmadan nasıl destek olacağımı da öğreniyorum.",
      rating: 5,
    },
  ];

  return (
    <section className="section-padding bg-slate-50 relative border-t border-slate-100 pb-32">
      <div className="container-custom">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={staggerContainer}
          className="text-center mb-16"
        >
          <motion.div variants={fadeInUp} className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-amber-50 border border-amber-100 mb-8 shadow-sm">
            <Star className="w-5 h-5 text-amber-500" />
            <span className="text-sm text-amber-900 font-bold uppercase tracking-wide">Kullanıcılarımız</span>
          </motion.div>
          <motion.h2 variants={fadeInUp} className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-slate-900 tracking-tight mb-8">
            Kullanıcılarımızdan
          </motion.h2>
          <motion.p variants={fadeInUp} className="text-xl text-slate-600 font-medium leading-relaxed max-w-3xl mx-auto">
            PRIZMA&apos;yı kullanan öğretmen, öğrenci ve velilerin deneyimleri.
          </motion.p>
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={staggerContainer}
          className="grid md:grid-cols-3 gap-10"
        >
          {testimonials.map((t) => (
            <motion.div
              key={t.name}
              variants={fadeInUp}
              className="p-10 rounded-3xl bg-white border border-slate-200 shadow-sm hover:border-amber-200 hover:shadow-[0_20px_40px_rgba(0,0,0,0.06)] transition-all duration-300"
            >
              <Quote className="w-12 h-12 text-amber-100 mb-6" />
              <p className="text-slate-700 text-lg font-medium italic leading-relaxed mb-8">&quot;{t.content}&quot;</p>
              <div className="flex items-center gap-2 mb-5">
                {Array.from({ length: t.rating }).map((_, i) => (
                  <Star key={i} className="w-5 h-5 text-amber-500 fill-amber-500" />
                ))}
              </div>
              <div className="pt-6 border-t border-slate-100">
                <div className="text-lg font-bold text-slate-900 tracking-tight mb-1">{t.name}</div>
                <div className="text-sm text-slate-500 font-medium">
                  {t.role}
                  {t.school && ` · ${t.school}`}
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
