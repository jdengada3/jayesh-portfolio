"use client";

import React from "react";
import { Cpu, Move3d, Network, Sparkles, Zap } from "lucide-react";
import { SceneMode, usePortfolio } from "@/components/context/PortfolioContext";

const MODES: { id: SceneMode; label: string; icon: React.ElementType }[] = [
  { id: "neural", label: "Neural Core", icon: Cpu },
  { id: "galaxy", label: "Vector Galaxy", icon: Sparkles },
  { id: "swarm", label: "Agentic Swarm", icon: Network },
];

export default function SceneHud() {
  const {
    sceneMode,
    setSceneMode,
    orbitEnabled,
    setOrbitEnabled,
    triggerPulse,
  } = usePortfolio();

  return (
    <div className="fixed bottom-4 right-4 z-40 flex flex-wrap items-center gap-1.5 rounded-2xl border border-white/15 bg-[#060b16]/85 backdrop-blur-xl p-1.5 shadow-[0_12px_40px_rgba(0,0,0,0.6)]">
      {MODES.map((m) => {
        const Icon = m.icon;
        const active = sceneMode === m.id;
        return (
          <button
            key={m.id}
            type="button"
            onClick={() => setSceneMode(m.id)}
            className={`inline-flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-[11px] font-mono transition-all ${
              active
                ? "bg-cyan-400/20 text-cyan-200 border border-cyan-400/40"
                : "text-slate-400 hover:text-white hover:bg-white/[0.06] border border-transparent"
            }`}
          >
            <Icon className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">{m.label}</span>
          </button>
        );
      })}

      <div className="h-5 w-px bg-white/10 mx-0.5" />

      <button
        type="button"
        onClick={() => setOrbitEnabled(!orbitEnabled)}
        title="Toggle 3D Drag-to-Orbit"
        className={`inline-flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-[11px] font-mono transition-all border ${
          orbitEnabled
            ? "bg-indigo-500/25 text-indigo-200 border-indigo-400/50"
            : "text-slate-400 hover:text-white hover:bg-white/[0.06] border-transparent"
        }`}
      >
        <Move3d className="h-3.5 w-3.5" />
        <span className="hidden md:inline">
          {orbitEnabled ? "Orbit ON" : "Orbit"}
        </span>
      </button>

      <button
        type="button"
        onClick={triggerPulse}
        title="Trigger 3D Core Pulse"
        className="inline-flex items-center gap-1 rounded-xl bg-emerald-400/15 hover:bg-emerald-400/25 border border-emerald-400/35 px-3 py-1.5 text-[11px] font-mono text-emerald-200 transition-all active:scale-95"
      >
        <Zap className="h-3.5 w-3.5" />
        <span>Pulse</span>
      </button>
    </div>
  );
}
