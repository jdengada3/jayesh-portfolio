"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { Briefcase, Calendar, ChevronDown, MapPin } from "lucide-react";
import { EXPERIENCES } from "@/data/profile";

export default function ExperienceSection() {
  const [expandedId, setExpandedId] = useState<string>(EXPERIENCES[0].id);

  return (
    <section
      id="experience"
      className="relative py-24 px-4 sm:px-6 lg:px-8"
    >
      <div className="mx-auto max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
        >
          <div className="font-mono text-xs uppercase tracking-[0.2em] text-cyan-400 mb-3">
            04 // Career Trajectory
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white">
            10+ Years of Engineering Impact
          </h2>
          <p className="mt-4 text-base sm:text-lg text-slate-300">
            From high-throughput OCR & eDiscovery engines and HIPAA-aware
            healthcare interoperability to enterprise .NET cloud platforms and
            production Generative AI.
          </p>
        </motion.div>

        {/* Timeline */}
        <div className="mt-12 relative space-y-6 before:absolute before:left-5 sm:before:left-6 before:top-2 before:bottom-2 before:w-px before:bg-gradient-to-b before:from-cyan-400/60 before:via-indigo-400/40 before:to-transparent">
          {EXPERIENCES.map((exp, idx) => {
            const isOpen = expandedId === exp.id;
            return (
              <motion.div
                key={exp.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.45, delay: idx * 0.06 }}
                className="relative pl-14 sm:pl-16"
              >
                {/* Timeline Node */}
                <div
                  className={`absolute left-2.5 sm:left-3.5 top-6 flex h-5 w-5 items-center justify-center rounded-full border-2 transition-colors ${
                    isOpen
                      ? "border-cyan-300 bg-cyan-400/30 shadow-[0_0_16px_rgba(34,211,238,0.6)]"
                      : "border-slate-600 bg-[#070d1a]"
                  }`}
                >
                  <div
                    className={`h-2 w-2 rounded-full ${
                      isOpen ? "bg-cyan-300" : "bg-slate-500"
                    }`}
                  />
                </div>

                {/* Card */}
                <div
                  className={`rounded-2xl border backdrop-blur-xl transition-all duration-300 ${
                    isOpen
                      ? "border-cyan-400/35 bg-[#081020]/90"
                      : "border-white/10 bg-[#070d1a]/70 hover:border-white/20"
                  }`}
                >
                  <button
                    type="button"
                    onClick={() =>
                      setExpandedId(isOpen ? "" : exp.id)
                    }
                    className="w-full text-left p-5 sm:p-6 flex items-start justify-between gap-4"
                  >
                    <div>
                      <div className="flex flex-wrap items-center gap-2 text-xs font-mono text-cyan-300 mb-1.5">
                        <span className="inline-flex items-center gap-1">
                          <Calendar className="h-3.5 w-3.5" />
                          {exp.period}
                        </span>
                        <span className="text-slate-600">•</span>
                        <span className="text-slate-400">{exp.duration}</span>
                      </div>

                      <h3 className="text-lg sm:text-xl font-bold text-white">
                        {exp.role}
                      </h3>

                      <div className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-slate-300">
                        <span className="inline-flex items-center gap-1.5 font-medium text-indigo-300">
                          <Briefcase className="h-3.5 w-3.5" />
                          {exp.company}
                        </span>
                        <span className="inline-flex items-center gap-1 text-xs text-slate-400">
                          <MapPin className="h-3.5 w-3.5" />
                          {exp.location}
                        </span>
                      </div>
                    </div>

                    <ChevronDown
                      className={`h-5 w-5 text-slate-400 shrink-0 mt-1 transition-transform duration-200 ${
                        isOpen ? "rotate-180 text-cyan-300" : ""
                      }`}
                    />
                  </button>

                  {isOpen && (
                    <div className="px-5 sm:px-6 pb-6 pt-0 border-t border-white/8">
                      <p className="mt-4 text-sm text-slate-300 leading-relaxed">
                        {exp.summary}
                      </p>

                      <ul className="mt-4 space-y-2">
                        {exp.highlights.map((h) => (
                          <li
                            key={h}
                            className="text-sm text-slate-300/90 flex items-start gap-2.5"
                          >
                            <span className="mt-2 h-1.5 w-1.5 rounded-full bg-cyan-400 shrink-0" />
                            <span>{h}</span>
                          </li>
                        ))}
                      </ul>

                      {exp.projects && exp.projects.length > 0 && (
                        <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-3">
                          {exp.projects.map((proj) => (
                            <div
                              key={proj.name}
                              className="rounded-xl border border-indigo-400/20 bg-indigo-500/[0.06] p-3.5"
                            >
                              <div className="font-mono text-xs font-semibold text-indigo-300">
                                KEY PROJECT // {proj.name}
                              </div>
                              <p className="mt-1 text-xs text-slate-300 leading-relaxed">
                                {proj.description}
                              </p>
                            </div>
                          ))}
                        </div>
                      )}

                      <div className="mt-5 flex flex-wrap gap-1.5">
                        {exp.tech.map((t) => (
                          <span
                            key={t}
                            className="rounded-lg border border-white/10 bg-white/[0.04] px-2.5 py-1 font-mono text-[11px] text-slate-300"
                          >
                            {t}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
