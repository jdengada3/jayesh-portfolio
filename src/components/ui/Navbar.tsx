"use client";

import React, { useEffect, useState } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import { ArrowUpRight, Command, Menu, X } from "lucide-react";
import { PROFILE } from "@/data/profile";
import { usePortfolio } from "@/components/context/PortfolioContext";

const NAV_LINKS = [
  { label: "Philosophy", href: "#philosophy" },
  { label: "Architecture", href: "#architecture" },
  { label: "Ask AI", href: "#ask-ai" },
  { label: "Systems", href: "#systems" },
  { label: "Experience", href: "#experience" },
  { label: "Stack", href: "#stack" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { setCommandOpen } = usePortfolio();
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 32);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="fixed top-0 inset-x-0 z-50">
      {/* Top scroll progress bar */}
      <motion.div
        className="h-[2px] bg-gradient-to-r from-cyan-400 via-indigo-400 to-emerald-400 origin-left"
        style={{ scaleX }}
      />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-4">
        <nav
          className={`flex items-center justify-between rounded-2xl px-5 py-3 transition-all duration-300 border ${
            scrolled
              ? "bg-[#060b16]/80 backdrop-blur-xl border-white/12 shadow-[0_8px_32px_rgba(0,0,0,0.45)]"
              : "bg-white/[0.02] backdrop-blur-md border-white/8"
          }`}
        >
          {/* Brand */}
          <a
            href="#top"
            className="flex items-center gap-3 group focus:outline-none"
          >
            <div className="relative flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-cyan-400/20 to-indigo-500/20 border border-cyan-400/30 font-mono text-sm font-bold text-cyan-300 group-hover:border-cyan-300 transition-colors">
              {PROFILE.initials}
            </div>
            <div className="hidden sm:block">
              <div className="text-sm font-semibold tracking-tight text-white">
                {PROFILE.name}
              </div>
              <div className="text-[11px] font-mono text-cyan-300/80">
                GENAI ARCHITECT
              </div>
            </div>
          </a>

          {/* Desktop Links */}
          <div className="hidden md:flex items-center gap-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="px-3.5 py-2 text-sm text-slate-300 hover:text-white rounded-lg hover:bg-white/[0.05] transition-colors"
              >
                {link.label}
              </a>
            ))}
          </div>

          {/* CTA + Command Palette + Mobile Toggle */}
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setCommandOpen(true)}
              title="Open Command Palette (Ctrl+K)"
              className="hidden sm:inline-flex items-center gap-1.5 rounded-xl border border-white/12 bg-white/[0.04] hover:bg-white/[0.09] px-3 py-2 font-mono text-xs text-slate-300 transition-colors"
            >
              <Command className="h-3.5 w-3.5 text-cyan-400" />
              <span>K</span>
            </button>

            <a
              href="#contact"
              className="hidden sm:inline-flex items-center gap-1.5 rounded-xl bg-cyan-400/15 hover:bg-cyan-400/25 border border-cyan-400/35 px-4 py-2 text-xs font-semibold uppercase tracking-wider text-cyan-200 transition-all"
            >
              Connect
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>

            <button
              type="button"
              aria-label="Toggle Menu"
              onClick={() => setMobileOpen((prev) => !prev)}
              className="md:hidden inline-flex items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] p-2 text-slate-200 hover:bg-white/[0.08]"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </nav>

        {/* Mobile Drawer */}
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-2 rounded-2xl border border-white/12 bg-[#070d1a]/95 backdrop-blur-xl p-4 md:hidden"
          >
            <div className="flex flex-col gap-1">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="rounded-xl px-4 py-2.5 text-sm text-slate-200 hover:bg-white/[0.06]"
                >
                  {link.label}
                </a>
              ))}
              <a
                href="#contact"
                onClick={() => setMobileOpen(false)}
                className="mt-2 flex items-center justify-center gap-2 rounded-xl bg-cyan-400/20 border border-cyan-400/30 px-4 py-2.5 text-sm font-semibold text-cyan-200"
              >
                Connect <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          </motion.div>
        )}
      </div>
    </header>
  );
}
