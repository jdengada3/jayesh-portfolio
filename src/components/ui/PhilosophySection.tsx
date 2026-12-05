"use client";

import React from "react";
import { motion } from "framer-motion";
import {
  Activity,
  Bot,
  Cloud,
  Layers,
  ShieldCheck,
  Workflow,
} from "lucide-react";
import { PHILOSOPHY_PILLARS, PROFILE } from "@/data/profile";

const ICONS = [Bot, ShieldCheck, Layers, Workflow, Cloud, Activity];

export default function PhilosophySection() {
  return (
    <section id="philosophy" className="relative py-24 px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
          className="max-w-3xl"
        >
          <div className="font-mono text-xs uppercase tracking-[0.2em] text-cyan-400 mb-3">
            01 // Beyond The LLM
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white">
            Architectural Philosophy
          </h2>
          <p className="mt-4 text-base sm:text-lg text-slate-300 leading-relaxed">
            {PROFILE.about}
          </p>
        </motion.div>

        {/* Quote Callout */}
        <motion.blockquote
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="mt-8 rounded-2xl border border-cyan-400/20 bg-gradient-to-r from-cyan-400/[0.07] via-indigo-500/[0.05] to-transparent p-6 sm:p-7 backdrop-blur-xl"
        >
          <p className="text-base sm:text-lg font-medium text-cyan-100 leading-relaxed">
            “{PROFILE.philosophyQuote}”
          </p>
        </motion.blockquote>

        {/* 6-Pillar Bento Grid */}
        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {PHILOSOPHY_PILLARS.map((pillar, idx) => {
            const Icon = ICONS[idx % ICONS.length];
            return (
              <motion.div
                key={pillar.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.45, delay: idx * 0.06 }}
                className="group relative rounded-2xl border border-white/10 bg-[#070d1a]/75 backdrop-blur-xl p-6 hover:border-cyan-400/35 hover:bg-[#091224]/85 transition-all duration-300"
              >
                <div className="flex items-center justify-between mb-4">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-cyan-400/10 border border-cyan-400/25 text-cyan-300 group-hover:scale-105 transition-transform">
                    <Icon className="h-5 w-5" />
                  </div>
                  <span className="font-mono text-xs text-slate-500 group-hover:text-cyan-400 transition-colors">
                    {pillar.index}
                  </span>
                </div>

                <h3 className="text-lg font-semibold text-white">
                  {pillar.title}
                </h3>
                <div className="text-xs font-mono text-cyan-300/85 mt-0.5 mb-3">
                  {pillar.subtitle}
                </div>
                <p className="text-sm text-slate-300/90 leading-relaxed">
                  {pillar.description}
                </p>

                <div className="mt-5 flex flex-wrap gap-1.5">
                  {pillar.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-lg border border-white/10 bg-white/[0.04] px-2.5 py-1 font-mono text-[11px] text-slate-300"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
