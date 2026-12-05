"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { Award, BadgeCheck, GraduationCap } from "lucide-react";
import {
  EDUCATION,
  SKILL_CATEGORIES,
  VERIFIED_ASSESSMENTS,
} from "@/data/profile";

export default function SkillsEducationSection() {
  const [activeTab, setActiveTab] = useState(SKILL_CATEGORIES[0].id);
  const currentCategory =
    SKILL_CATEGORIES.find((c) => c.id === activeTab) ?? SKILL_CATEGORIES[0];

  return (
    <section id="stack" className="relative py-24 px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
          className="max-w-3xl"
        >
          <div className="font-mono text-xs uppercase tracking-[0.2em] text-cyan-400 mb-3">
            05 // Capabilities & Credentials
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white">
            Technical Matrix & Education
          </h2>
        </motion.div>

        <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Skills Matrix */}
          <div className="lg:col-span-7 rounded-3xl border border-white/10 bg-[#070d1a]/80 backdrop-blur-xl p-6 sm:p-8">
            <div className="flex flex-wrap gap-2 mb-6">
              {SKILL_CATEGORIES.map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setActiveTab(cat.id)}
                  className={`rounded-xl px-3.5 py-2 text-xs font-mono transition-all border ${
                    activeTab === cat.id
                      ? "border-cyan-400/50 bg-cyan-400/15 text-cyan-200"
                      : "border-white/10 bg-white/[0.03] text-slate-400 hover:text-white"
                  }`}
                >
                  {cat.label}
                </button>
              ))}
            </div>

            <div className="flex flex-wrap gap-2.5">
              {currentCategory.skills.map((skill) => (
                <span
                  key={skill}
                  className="rounded-xl border border-white/10 bg-white/[0.04] hover:border-cyan-400/40 hover:bg-cyan-400/10 px-3.5 py-2 text-sm text-slate-200 transition-colors"
                >
                  {skill}
                </span>
              ))}
            </div>

            {/* Verified Assessments */}
            <div className="mt-8 pt-6 border-t border-white/10">
              <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-emerald-300 mb-3">
                <BadgeCheck className="h-4 w-4" />
                Passed LinkedIn Skill Assessments
              </div>
              <div className="flex flex-wrap gap-2">
                {VERIFIED_ASSESSMENTS.map((item) => (
                  <span
                    key={item}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-emerald-400/25 bg-emerald-400/10 px-3 py-1.5 text-xs font-medium text-emerald-200"
                  >
                    <Award className="h-3.5 w-3.5" />
                    {item}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Education & Target Roles */}
          <div className="lg:col-span-5 space-y-5">
            <div className="rounded-3xl border border-white/10 bg-[#070d1a]/80 backdrop-blur-xl p-6 sm:p-7">
              <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-cyan-300 mb-5">
                <GraduationCap className="h-4 w-4" />
                Academic Foundation
              </div>

              <div className="space-y-5">
                {EDUCATION.map((edu) => (
                  <div
                    key={edu.institution}
                    className="rounded-2xl border border-white/8 bg-white/[0.03] p-4"
                  >
                    <div className="font-mono text-xs text-indigo-300">
                      {edu.period}
                    </div>
                    <h3 className="mt-1 text-base font-semibold text-white">
                      {edu.degree}
                    </h3>
                    <div className="text-sm text-slate-300">
                      {edu.institution}
                    </div>
                    <div className="mt-2.5 flex flex-wrap gap-1.5">
                      {edu.skills.map((s) => (
                        <span
                          key={s}
                          className="rounded-md bg-white/[0.04] px-2 py-0.5 font-mono text-[11px] text-slate-400"
                        >
                          {s}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-3xl border border-indigo-400/25 bg-gradient-to-br from-indigo-500/12 to-cyan-500/8 backdrop-blur-xl p-6">
              <div className="font-mono text-xs uppercase tracking-wider text-indigo-300 mb-2">
                Next Chapter Focus
              </div>
              <p className="text-sm text-slate-200 leading-relaxed">
                Driving AI strategy, enterprise reference architectures, and
                production GenAI adoption as{" "}
                <span className="text-white font-semibold">
                  GenAI Architect / Staff AI Engineer / Lead AI Engineer
                </span>
                .
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
