"use client";

// ============================================================
// PRIZMA — Footer Component
// ============================================================

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { Mail, MapPin, Phone, ArrowUpRight, Heart } from "lucide-react";

const footerLinks = {
  platform: [
    { label: "Özellikler", href: "/features" },
    { label: "Roller", href: "/roles" },
    { label: "Demo", href: "/demo" },
    { label: "Tasarım Sistemi", href: "/app/design-system" },
  ],
  company: [
    { label: "Hakkımızda", href: "/about" },
    { label: "İletişim", href: "/contact" },
    { label: "Gizlilik Politikası", href: "#" },
    { label: "Kullanım Şartları", href: "#" },
  ],
  roles: [
    { label: "Öğrenci Paneli", href: "/app/student/dashboard" },
    { label: "Öğretmen Paneli", href: "/app/teacher/dashboard" },
    { label: "Veli Paneli", href: "/app/parent/dashboard" },
  ],
};

export default function Footer() {
  return (
    <footer className="relative bg-[#0F172A] border-t border-slate-200 text-white overflow-hidden">
      {/* Decorative Elements */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-blue-500/20 rounded-full blur-[100px]" />
        <div className="absolute bottom-0 right-1/4 w-80 h-80 bg-cyan-500/20 rounded-full blur-[100px]" />
      </div>

      {/* CTA Band */}
      <div className="relative border-b border-white/10 bg-white/5">
        <div className="container-custom py-16 md:py-20">
          <div className="flex flex-col md:flex-row items-center justify-between gap-8">
            <div className="text-center md:text-left">
              <h2 className="text-2xl md:text-3xl font-bold mb-3">
                Öğrenmenin geleceğini birlikte inşa edelim
              </h2>
              <p className="text-white/60 text-lg max-w-xl">
                PRIZMA ile her öğrenciye kendi hızında, kendi tarzında öğrenme fırsatı sunun.
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-3">
              <Link
                href="/demo"
                className="flex items-center justify-center gap-2 px-8 py-3.5 bg-blue-600 text-white font-semibold rounded-xl hover:shadow-[0_0_20px_rgba(37,99,235,0.3)] hover:bg-blue-700 transition-all duration-300 hover:-translate-y-0.5"
              >
                Demo İncele
                <ArrowUpRight className="w-4 h-4" />
              </Link>
              <Link
                href="/contact"
                className="flex items-center justify-center gap-2 px-8 py-3.5 bg-white/10 border border-white/20 text-white font-semibold rounded-xl hover:bg-white/20 transition-all duration-300"
              >
                İletişime Geç
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Main Footer */}
      <div className="relative container-custom py-16">
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-10">
          {/* Brand Column */}
          <div className="col-span-2 md:col-span-4 lg:col-span-2">
            <Link href="/" className="flex items-center gap-3 mb-5">
              <div className="relative w-14 h-14">
                <Image src="/logo.png" alt="PRIZMA" fill className="object-contain" />
              </div>
              <span className="text-2xl font-extrabold tracking-tight">PRIZMA</span>
            </Link>
            <p className="text-slate-300 text-sm leading-relaxed mb-6 max-w-sm">
              Her öğrencinin hedeflerine ulaşması için geliştirilmiş
              yapay zeka destekli Türkiye'nin en yenilikçi sınav hazırlık ve okul destek platformu.
            </p>
            <div className="space-y-3">
              <a
                href="mailto:info@prizma.app"
                className="flex items-center gap-3 text-sm text-slate-300 hover:text-white transition-colors"
              >
                <div className="w-8 h-8 rounded-lg bg-white/5 flex items-center justify-center">
                  <Mail className="w-4 h-4 text-blue-400" />
                </div>
                info@prizma.app
              </a>
              <div className="flex items-center gap-3 text-sm text-slate-400">
                <div className="w-8 h-8 rounded-lg bg-slate-800 flex items-center justify-center">
                  <MapPin className="w-4 h-4 text-emerald-400" />
                </div>
                İstanbul, Türkiye
              </div>
              <a
                href="tel:+902121234567"
                className="flex items-center gap-3 text-sm text-slate-400 hover:text-white transition-colors"
              >
                <div className="w-8 h-8 rounded-lg bg-slate-800 flex items-center justify-center">
                  <Phone className="w-4 h-4 text-cyan-400" />
                </div>
                +90 (212) 123 45 67
              </a>
            </div>
          </div>

          {/* Links Columns */}
          <div className="col-span-1 border-l border-slate-800 pl-6 lg:pl-10">
            <h3 className="text-sm font-semibold text-slate-900 mb-4 uppercase tracking-wider">
              Platform
            </h3>
            <ul className="space-y-3">
              {footerLinks.platform.map((link) => (
                <li key={`${link.href}-${link.label}`}>
                  <Link
                    href={link.href}
                    className="text-sm text-slate-600 hover:text-blue-600 transition-colors duration-200"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company Links */}
          <div>
            <h3 className="text-sm font-semibold text-slate-900 mb-4 uppercase tracking-wider">
              Kurumsal
            </h3>
            <ul className="space-y-3">
              {footerLinks.company.map((link) => (
                <li key={`${link.href}-${link.label}`}>
                  <Link
                    href={link.href}
                    className="text-sm text-slate-600 hover:text-blue-600 transition-colors duration-200"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Role Links */}
          <div>
            <h3 className="text-sm font-semibold text-white mb-4 uppercase tracking-wider">
              Paneller
            </h3>
            <ul className="space-y-3">
              {footerLinks.roles.map((link) => (
                <li key={`${link.href}-${link.label}`}>
                  <Link
                    href={link.href}
                    className="text-sm text-slate-600 hover:text-blue-600 transition-colors duration-200"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="relative border-t border-slate-200 bg-slate-100 font-medium">
        <div className="container-custom py-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-slate-500 text-sm text-center md:text-left">
              © {new Date().getFullYear()} PRIZMA Eğitim Teknolojileri. Tüm hakları saklıdır.
            </p>
            <div className="flex items-center gap-2 text-sm text-slate-500">
              <span>Türkiye'de sevgiyle geliştirildi</span>
              <Heart className="w-4 h-4 text-red-500 fill-red-500 animate-pulse" />
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
