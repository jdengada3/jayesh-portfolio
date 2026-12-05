"use client";

import React, { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Bot,
  Copy,
  Cpu,
  Network,
  Search,
  Sparkles,
  X,
  Zap,
} from "lucide-react";
import { usePortfolio } from "@/components/context/PortfolioContext";
import { PROFILE } from "@/data/profile";

interface CommandItem {
  id: string;
  label: string;
  group: string;
  icon: React.ElementType;
  action: () => void;
}

export default function CommandPalette() {
  const {
    commandOpen,
    setCommandOpen,
    setSceneMode,
    triggerPulse,
    orbitEnabled,
    setOrbitEnabled,
  } = usePortfolio();
  const [query, setQuery] = useState("");

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setCommandOpen(!commandOpen);
      } else if (e.key === "Escape") {
        setCommandOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [commandOpen, setCommandOpen]);

  const items: CommandItem[] = useMemo(
    () => [
      {
        id: "ask-ai",
        label: "Open Ask Jayesh AI (RAG Simulator)",
        group: "Interactive",
        icon: Bot,
        action: () => {
          document.getElementById("ask-ai")?.scrollIntoView({ behavior: "smooth" });
        },
      },
      {
        id: "mode-neural",
        label: "3D Mode: Neural Core",
        group: "3D Scene",
        icon: Cpu,
        action: () => setSceneMode("neural"),
      },
      {
        id: "mode-galaxy",
        label: "3D Mode: Vector Galaxy",
        group: "3D Scene",
        icon: Sparkles,
        action: () => setSceneMode("galaxy"),
      },
      {
        id: "mode-swarm",
        label: "3D Mode: Agentic Swarm",
        group: "3D Scene",
        icon: Network,
        action: () => setSceneMode("swarm"),
      },
      {
        id: "toggle-orbit",
        label: orbitEnabled ? "Disable 3D Drag-to-Orbit" : "Enable 3D Drag-to-Orbit",
        group: "3D Scene",
        icon: Sparkles,
        action: () => setOrbitEnabled(!orbitEnabled),
      },
      {
        id: "pulse-core",
        label: "Trigger 3D Core Energy Pulse",
        group: "3D Scene",
        icon: Zap,
        action: () => triggerPulse(),
      },
      {
        id: "nav-systems",
        label: "Jump to Enterprise Systems",
        group: "Navigation",
        icon: Search,
        action: () =>
          document.getElementById("systems")?.scrollIntoView({ behavior: "smooth" }),
      },
      {
        id: "nav-experience",
        label: "Jump to Experience Timeline",
        group: "Navigation",
        icon: Search,
        action: () =>
          document
            .getElementById("experience")
            ?.scrollIntoView({ behavior: "smooth" }),
      },
      {
        id: "copy-email",
        label: `Copy Email (${PROFILE.email})`,
        group: "Actions",
        icon: Copy,
        action: () => {
          navigator.clipboard?.writeText(PROFILE.email);
        },
      },
    ],
    [orbitEnabled, setOrbitEnabled, setSceneMode, triggerPulse]
  );

  const filtered = items.filter(
    (item) =>
      item.label.toLowerCase().includes(query.toLowerCase()) ||
      item.group.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <AnimatePresence>
      {commandOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => setCommandOpen(false)}
          className="fixed inset-0 z-[90] flex items-start justify-center bg-black/70 backdrop-blur-sm pt-24 px-4"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: -12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: -12 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-lg overflow-hidden rounded-2xl border border-white/15 bg-[#070d1a]/95 shadow-2xl"
          >
            <div className="flex items-center gap-3 border-b border-white/10 px-4 py-3.5">
              <Search className="h-4 w-4 text-cyan-400" />
              <input
                type="text"
                autoFocus
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Type a command, 3D mode, or section..."
                className="w-full bg-transparent text-sm text-white placeholder:text-slate-500 focus:outline-none"
              />
              <button
                type="button"
                onClick={() => setCommandOpen(false)}
                className="rounded-lg p-1 text-slate-400 hover:bg-white/10 hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="max-h-80 overflow-y-auto p-2 space-y-1">
              {filtered.map((item) => {
                const Icon = item.icon;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => {
                      item.action();
                      setCommandOpen(false);
                      setQuery("");
                    }}
                    className="w-full flex items-center justify-between rounded-xl px-3.5 py-2.5 text-left text-sm text-slate-200 hover:bg-cyan-400/15 hover:text-white transition-colors"
                  >
                    <span className="flex items-center gap-2.5">
                      <Icon className="h-4 w-4 text-cyan-400" />
                      {item.label}
                    </span>
                    <span className="font-mono text-[10px] uppercase text-slate-500">
                      {item.group}
                    </span>
                  </button>
                );
              })}
              {filtered.length === 0 && (
                <div className="py-8 text-center text-sm text-slate-500">
                  No matching commands.
                </div>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
