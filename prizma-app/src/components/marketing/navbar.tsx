"use client";

// ============================================================
// PRIZMA — Navbar Component
// Premium navigation with glassmorphism and smooth animations
// ============================================================

import React, { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, ChevronDown, ArrowRight } from "lucide-react";

const navLinks = [
  { href: "/", label: "Ana Sayfa" },
  {
    label: "Platform",
    children: [
      { href: "/features", label: "Özellikler" },
      { href: "/roles", label: "Roller" },
      { href: "/demo", label: "Demo" },
    ],
  },
  { href: "/about", label: "Hakkımızda" },
  { href: "/contact", label: "İletişim" },
];

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <motion.header
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled
            ? "bg-white/85 backdrop-blur-xl shadow-lg border-b border-slate-200/50"
            : "bg-transparent"
        }`}
      >
        <div className="container-custom">
          <nav className="flex items-center h-[88px]" role="navigation" aria-label="Ana navigasyon">
            {/* Logo */}
            <Link href="/" className="flex items-center gap-3 group mr-12" aria-label="PRIZMA Ana Sayfa">
              <div className="relative w-14 h-14 transition-transform duration-300 group-hover:scale-105">
                <Image
                  src="/logo.png"
                  alt="PRIZMA Logo"
                  fill
                  className="object-contain"
                  priority
                />
              </div>
              <div className="flex flex-col text-left">
                <span className="text-2xl font-black text-slate-900 leading-none">PRIZMA</span>
                <span className="text-[10px] font-bold text-blue-600 tracking-wider">EĞİTİM PLATFORMU</span>
              </div>
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden lg:flex items-center gap-1 flex-1">
              {navLinks.map((link) =>
                link.children ? (
                  <div
                    key={link.label}
                    className="relative"
                    onMouseEnter={() => setOpenDropdown(link.label)}
                    onMouseLeave={() => setOpenDropdown(null)}
                  >
                    <button
                      className={`flex items-center gap-1 px-4 py-2 text-sm font-bold rounded-xl transition-all duration-200 ${
                        isScrolled
                          ? "text-slate-600 hover:text-blue-700 hover:bg-blue-50"
                          : "text-slate-700 hover:text-blue-700 hover:bg-white/50"
                      }`}
                      aria-expanded={openDropdown === link.label}
                      aria-haspopup="true"
                    >
                      {link.label}
                      <ChevronDown
                        className={`w-4 h-4 transition-transform duration-200 ${
                          openDropdown === link.label ? "rotate-180" : ""
                        }`}
                      />
                    </button>
                    <AnimatePresence>
                      {openDropdown === link.label && (
                        <motion.div
                          initial={{ opacity: 0, y: 8, scale: 0.96 }}
                          animate={{ opacity: 1, y: 0, scale: 1 }}
                          exit={{ opacity: 0, y: 8, scale: 0.96 }}
                          transition={{ duration: 0.15 }}
                          className="absolute top-full left-0 mt-1 w-52 bg-white rounded-2xl shadow-[0_10px_40px_rgba(0,0,0,0.08)] border border-slate-100 overflow-hidden"
                        >
                          {link.children.map((child) => (
                            <Link
                              key={child.href}
                              href={child.href}
                              className="block px-4 py-3 text-sm font-semibold text-slate-600 hover:text-blue-700 hover:bg-blue-50 transition-colors duration-150"
                            >
                              {child.label}
                            </Link>
                          ))}
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                ) : (
                  <Link
                    key={link.href}
                    href={link.href!}
                    className={`px-4 py-2 text-sm font-bold rounded-xl transition-all duration-200 ${
                      isScrolled
                        ? "text-slate-600 hover:text-blue-700 hover:bg-blue-50"
                        : "text-slate-700 hover:text-blue-700 hover:bg-white/50"
                    }`}
                  >
                    {link.label}
                  </Link>
                )
              )}
            </div>

            {/* CTA Buttons */}
            <div className="hidden lg:flex items-center gap-3">
              <Link
                href="/auth"
                className="px-5 py-2.5 text-sm font-bold text-slate-700 hover:text-blue-700 transition-colors"
              >
                Giriş Yap
              </Link>
              <Link
                href="/auth"
                className="flex items-center gap-2 px-6 py-2.5 bg-blue-600 text-white text-sm font-bold rounded-2xl shadow-lg shadow-blue-500/20 hover:bg-blue-700 transition-all duration-300 hover:-translate-y-0.5"
              >
                Basla
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className={`lg:hidden p-2 rounded-xl transition-colors ${
                isScrolled ? "text-slate-600 hover:bg-slate-100" : "text-slate-700 hover:bg-slate-200/50"
              }`}
              aria-label={isMobileMenuOpen ? "Menüyü kapat" : "Menüyü aç"}
              aria-expanded={isMobileMenuOpen}
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </nav>
        </div>
      </motion.header>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-40 lg:hidden"
          >
            <div
              className="absolute inset-0 bg-black/60 backdrop-blur-sm"
              onClick={() => setIsMobileMenuOpen(false)}
            />
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 30, stiffness: 300 }}
              className="absolute right-0 top-0 bottom-0 w-[85%] max-w-sm bg-white shadow-2xl border-l border-slate-100"
            >
              <div className="flex items-center justify-between p-5 border-b border-slate-100">
                <div className="flex items-center gap-2">
                  <div className="relative w-10 h-10">
                    <Image src="/logo.png" alt="PRIZMA" fill className="object-contain" />
                  </div>
                  <span className="text-xl font-bold text-slate-900">PRIZMA</span>
                </div>
                <button
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="p-2 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded-xl transition-colors"
                  aria-label="Menüyü kapat"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              <div className="flex-1 overflow-y-auto py-4">
                <div className="flex flex-col gap-1 px-5">
                  <Link
                    href="/"
                    className="block px-4 py-3 text-base font-semibold text-slate-700 hover:text-blue-700 hover:bg-blue-50 rounded-xl transition-colors"
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    Ana Sayfa
                  </Link>
                    
                    <div className="px-4 py-2">
                      <span className="text-sm font-bold text-slate-400 uppercase tracking-wider">
                        Platform
                      </span>
                      <div className="mt-2 space-y-1">
                        <Link href="/features" className="block px-4 py-3 text-slate-600 font-medium hover:text-blue-700 hover:bg-blue-50 rounded-xl transition-colors" onClick={() => setIsMobileMenuOpen(false)}>Özellikler</Link>
                        <Link href="/roles" className="block px-4 py-3 text-slate-600 font-medium hover:text-blue-700 hover:bg-blue-50 rounded-xl transition-colors" onClick={() => setIsMobileMenuOpen(false)}>Roller</Link>
                        <Link href="/demo" className="block px-4 py-3 text-slate-600 font-medium hover:text-blue-700 hover:bg-blue-50 rounded-xl transition-colors" onClick={() => setIsMobileMenuOpen(false)}>Demo</Link>
                      </div>
                    </div>

                    <Link
                      href="/about"
                      className="block px-4 py-3 text-base font-semibold text-slate-700 hover:text-blue-700 hover:bg-blue-50 rounded-xl transition-colors"
                      onClick={() => setIsMobileMenuOpen(false)}
                    >
                      Hakkımızda
                    </Link>
                </div>
              </div>
              <div className="p-5 border-t border-slate-100 space-y-3">
                <Link
                  href="/auth"
                  className="flex justify-center px-4 py-3 text-base font-medium text-slate-700 hover:text-blue-700 bg-slate-50 hover:bg-blue-50 rounded-xl transition-colors"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  Giriş Yap
                </Link>
                <Link
                  href="/auth"
                  className="flex justify-center px-4 py-3 bg-blue-600 text-white text-base font-semibold rounded-xl hover:bg-blue-700 transition-colors"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  Basla
                </Link>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
