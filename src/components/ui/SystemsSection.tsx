"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, Layers, Sparkles } from "lucide-react";
import { SYSTEM_CASE_STUDIES } from "@/data/profile";

const CATEGORIES = [
  "All",
  "GenAI & RAG",
  "Cloud & .NET",
  "Healthcare",
  "Document AI",
] as const;

export default function SystemsSection() {
  const [filter, setFilter] = useState<(typeof CATEGORIES)[number]>("All");

  const filtered =
    filter === "All"
      ? SYSTEM_CASE_STUDIES
      : SYSTEM_CASE_STUDIES.filter((item) => item.category === filter);

  return (
    <section id="systems" className="relative py-24 px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5 }}
            className="max-w-2xl"
          >
            <div className="font-mono text-xs uppercase tracking-[0.2em] text-cyan-400 mb-3">
              03 // Production Systems
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white">
              Featured Enterprise Platforms
            </h2>
            <p className="mt-4 text-base sm:text-lg text-slate-300">
              High-impact AI, cloud-native, healthcare interoperability, and
              document intelligence systems delivered in production.
            </p>
          </motion.div>

          {/* Category Filter */}
          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setFilter(cat)}
                className={`rounded-xl px-3.5 py-2 text-xs font-mono transition-all border ${
                  filter === cat
                    ? "border-cyan-400/50 bg-cyan-400/15 text-cyan-200"
                    : "border-white/10 bg-white/[0.03] text-slate-400 hover:text-white hover:border-white/20"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Systems Grid */}
        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((sys, idx) => (
            <motion.article
              key={sys.id}
              layout
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.4, delay: idx * 0.05 }}
              className="group flex flex-col justify-between rounded-3xl border border-white/10 bg-[#070d1a]/80 backdrop-blur-xl p-6 sm:p-7 hover:border-cyan-400/40 hover:-translate-y-1 transition-all duration-300"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-4">
                  <span className="inline-flex items-center gap-1.5 rounded-lg border border-indigo-400/30 bg-indigo-500/10 px-2.5 py-1 font-mono text-[11px] text-indigo-300">
                    <Layers className="h-3 w-3" />
                    {sys.category}
                  </span>
                  <span className="font-mono text-[11px] text-slate-400">
                    {sys.company}
                  </span>
                </div>

                <h3 className="text-xl font-bold text-white group-hover:text-cyan-200 transition-colors">
                  {sys.title}
                </h3>

                <div className="mt-2 inline-flex items-center gap-1.5 text-xs font-mono text-emerald-300">
                  <Sparkles className="h-3.5 w-3.5" />
                  {sys.impact}
                </div>

                <p className="mt-3 text-sm text-slate-300/90 leading-relaxed">
                  {sys.description}
                </p>

                <ul className="mt-5 space-y-2 border-t border-white/8 pt-4">
                  {sys.architecture.map((line) => (
                    <li
                      key={line}
                      className="text-xs text-slate-300 flex items-start gap-2"
                    >
                      <ArrowUpRight className="h-3.5 w-3.5 text-cyan-400 shrink-0 mt-0.5" />
                      <span>{line}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 flex flex-wrap gap-1.5 pt-4 border-t border-white/8">
                {sys.tech.map((t) => (
                  <span
                    key={t}
                    className="rounded-md bg-white/[0.04] border border-white/8 px-2 py-1 font-mono text-[11px] text-slate-300"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
