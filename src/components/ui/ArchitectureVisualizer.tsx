"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { CheckCircle2, ChevronRight, Cpu, ShieldAlert } from "lucide-react";
import { PIPELINE_STAGES } from "@/data/profile";

export default function ArchitectureVisualizer() {
  const [activeId, setActiveId] = useState(PIPELINE_STAGES[0].id);
  const activeStage =
    PIPELINE_STAGES.find((s) => s.id === activeId) ?? PIPELINE_STAGES[0];

  return (
    <section
      id="architecture"
      className="relative py-24 px-4 sm:px-6 lg:px-8"
    >
      <div className="mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
          className="max-w-3xl"
        >
          <div className="font-mono text-xs uppercase tracking-[0.2em] text-cyan-400 mb-3">
            02 // Interactive Blueprint
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white">
            Enterprise RAG & Agentic Ecosystem
          </h2>
          <p className="mt-4 text-base sm:text-lg text-slate-300">
            Explore how I design end-to-end production AI pipelines—from
            automated ingestion and hybrid vector retrieval to multi-agent
            orchestration and LLM-as-a-Judge observability.
          </p>
        </motion.div>

        {/* Pipeline Step Selector */}
        <div className="mt-10 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
          {PIPELINE_STAGES.map((stage) => {
            const isActive = stage.id === activeStage.id;
            return (
              <button
                key={stage.id}
                type="button"
                onClick={() => setActiveId(stage.id)}
                className={`group relative text-left rounded-2xl border p-4 transition-all duration-200 ${
                  isActive
                    ? "border-cyan-400/60 bg-cyan-400/12 shadow-[0_0_25px_rgba(34,211,238,0.18)]"
                    : "border-white/10 bg-[#070d1a]/70 hover:border-white/25 hover:bg-white/[0.04]"
                }`}
              >
                <div className="flex items-center justify-between mb-2">
                  <span
                    className={`font-mono text-xs font-semibold ${
                      isActive ? "text-cyan-300" : "text-slate-500"
                    }`}
                  >
                    STAGE {stage.step}
                  </span>
                  <ChevronRight
                    className={`h-4 w-4 transition-transform ${
                      isActive
                        ? "text-cyan-300 translate-x-0.5"
                        : "text-slate-600"
                    }`}
                  />
                </div>
                <div className="text-sm font-semibold text-white">
                  {stage.shortTitle}
                </div>
              </button>
            );
          })}
        </div>

        {/* Active Stage Detail Panel */}
        <div className="mt-6 rounded-3xl border border-white/12 bg-[#060b16]/85 backdrop-blur-2xl p-6 sm:p-8 lg:p-10">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeStage.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.22 }}
              className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start"
            >
              {/* Left Column: Summary & Metrics */}
              <div className="lg:col-span-7">
                <div className="inline-flex items-center gap-2 rounded-lg border border-cyan-400/25 bg-cyan-400/10 px-3 py-1 font-mono text-xs text-cyan-300 mb-4">
                  <Cpu className="h-3.5 w-3.5" />
                  Stage {activeStage.step} Architecture
                </div>
                <h3 className="text-2xl sm:text-3xl font-bold text-white">
                  {activeStage.title}
                </h3>
                <p className="mt-4 text-base text-slate-300 leading-relaxed">
                  {activeStage.summary}
                </p>

                <div className="mt-7 grid grid-cols-2 gap-4">
                  {activeStage.metrics.map((m) => (
                    <div
                      key={m.label}
                      className="rounded-xl border border-white/10 bg-white/[0.03] p-4"
                    >
                      <div className="font-mono text-[11px] uppercase tracking-wider text-slate-400">
                        {m.label}
                      </div>
                      <div className="mt-1 text-base font-semibold text-cyan-200">
                        {m.value}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Right Column: Components & Guardrails */}
              <div className="lg:col-span-5 space-y-5">
                <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-5">
                  <div className="font-mono text-xs uppercase tracking-wider text-indigo-300 mb-3">
                    Core Stack & Services
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {activeStage.components.map((comp) => (
                      <div
                        key={comp}
                        className="flex items-center gap-2 rounded-xl border border-white/8 bg-[#0b1325] px-3 py-2 text-xs font-medium text-slate-200"
                      >
                        <CheckCircle2 className="h-3.5 w-3.5 text-cyan-400 shrink-0" />
                        <span>{comp}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="rounded-2xl border border-emerald-400/20 bg-emerald-400/[0.05] p-5">
                  <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-emerald-300 mb-3">
                    <ShieldAlert className="h-4 w-4" />
                    Production Guardrails
                  </div>
                  <ul className="space-y-2">
                    {activeStage.guardrails.map((g) => (
                      <li
                        key={g}
                        className="text-sm text-slate-200 flex items-start gap-2"
                      >
                        <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-emerald-400 shrink-0" />
                        <span>{g}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
