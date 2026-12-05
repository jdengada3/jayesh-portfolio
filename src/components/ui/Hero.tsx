"use client";

import React from "react";
import { motion } from "framer-motion";
import {
  ArrowDownRight,
  Cpu,
  Mail,
  MapPin,
  Sparkles,
} from "lucide-react";
import { PROFILE } from "@/data/profile";

function LinkedInIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
    </svg>
  );
}

export default function Hero() {
  return (
    <section
      id="top"
      className="relative min-h-screen flex items-center pt-28 pb-16 px-4 sm:px-6 lg:px-8"
    >
      <div className="mx-auto max-w-7xl w-full grid grid-cols-1 lg:grid-cols-12 items-center gap-8">
        <div className="lg:col-span-7">
          {/* Status Badge */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2.5 rounded-full border border-cyan-400/25 bg-cyan-400/[0.08] px-4 py-1.5 backdrop-blur-md mb-7"
          >
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400" />
            </span>
            <span className="font-mono text-xs tracking-wider text-cyan-200 uppercase">
              GenAI Architect · Staff / Lead AI Engineer
            </span>
          </motion.div>

          {/* Main Display Title */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.08 }}
            className="text-5xl sm:text-6xl lg:text-7xl font-bold tracking-tight text-white leading-[1.04]"
          >
            {PROFILE.name}
            <span className="block mt-2 bg-gradient-to-r from-cyan-300 via-sky-200 to-indigo-400 bg-clip-text text-transparent text-3xl sm:text-4xl lg:text-5xl font-semibold">
              {PROFILE.role}
            </span>
          </motion.h1>

          {/* Subtitle */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.16 }}
            className="mt-6 text-lg sm:text-xl text-slate-300/95 leading-relaxed max-w-2xl"
          >
            {PROFILE.tagline}{" "}
            <span className="text-slate-400">
              Architecting RAG pipelines, Agentic AI workflows, and resilient{" "}
              <span className="text-cyan-300 font-medium">.NET & Azure</span>{" "}
              ecosystems across healthcare, energy, and enterprise SaaS.
            </span>
          </motion.p>

          {/* Meta Info */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.22 }}
            className="mt-6 flex flex-wrap items-center gap-4 text-xs sm:text-sm text-slate-400 font-mono"
          >
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="h-4 w-4 text-cyan-400" />
              {PROFILE.location}
            </span>
            <span className="text-slate-600">•</span>
            <span className="inline-flex items-center gap-1.5">
              <Cpu className="h-4 w-4 text-indigo-400" />
              Azure OpenAI · Semantic Kernel · AutoGen · .NET 8
            </span>
          </motion.div>

          {/* Action Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.28 }}
            className="mt-9 flex flex-wrap items-center gap-3.5"
          >
            <a
              href="#architecture"
              className="group inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-cyan-400 to-sky-400 px-6 py-3.5 text-sm font-semibold text-slate-950 shadow-[0_0_30px_rgba(34,211,238,0.3)] hover:shadow-[0_0_40px_rgba(34,211,238,0.5)] transition-all"
            >
              <Sparkles className="h-4 w-4" />
              Explore AI Architecture
              <ArrowDownRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
            </a>

            <a
              href="#systems"
              className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/[0.04] hover:bg-white/[0.09] px-6 py-3.5 text-sm font-medium text-white backdrop-blur-md transition-all"
            >
              Enterprise Systems
            </a>

            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn Profile"
              className="inline-flex items-center gap-2 rounded-xl border border-white/12 bg-white/[0.03] hover:border-cyan-400/40 hover:text-cyan-300 px-4 py-3.5 text-sm text-slate-300 backdrop-blur-md transition-all"
            >
              <LinkedInIcon className="h-4 w-4" />
              <span className="hidden sm:inline">LinkedIn</span>
            </a>

            <a
              href={`mailto:${PROFILE.email}`}
              aria-label="Email Jayesh"
              className="inline-flex items-center gap-2 rounded-xl border border-white/12 bg-white/[0.03] hover:border-cyan-400/40 hover:text-cyan-300 px-4 py-3.5 text-sm text-slate-300 backdrop-blur-md transition-all"
            >
              <Mail className="h-4 w-4" />
              <span className="hidden sm:inline">Email</span>
            </a>
          </motion.div>

          {/* Stats Strip */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.36 }}
            className="mt-14 grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4"
          >
            {PROFILE.stats.map((stat) => (
              <div
                key={stat.label}
                className="rounded-2xl border border-white/10 bg-[#070d1a]/70 backdrop-blur-xl p-4 sm:p-5 hover:border-cyan-400/30 transition-colors"
              >
                <div className="text-2xl sm:text-3xl font-bold tracking-tight text-white">
                  {stat.value}
                </div>
                <div className="mt-1 text-xs font-mono uppercase tracking-wider text-slate-400">
                  {stat.label}
                </div>
              </div>
            ))}
          </motion.div>
        </div>
        {/* Open 3D Viewport Column on Desktop */}
        <div className="hidden lg:flex lg:col-span-5 items-end justify-end h-[420px] pointer-events-none">
          <div className="rounded-2xl border border-white/10 bg-[#060b16]/60 backdrop-blur-md px-4 py-2.5 font-mono text-[11px] text-cyan-200/90">
            INTERACTIVE 3D WEBGL · USE HUD BELOW TO SWITCH MODES OR ORBIT
          </div>
        </div>
      </div>
    </section>
  );
}
