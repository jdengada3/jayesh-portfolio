"use client";

import React, { createContext, useContext, useState } from "react";

export type SceneMode = "neural" | "galaxy" | "swarm";

interface PortfolioContextValue {
  sceneMode: SceneMode;
  setSceneMode: (mode: SceneMode) => void;
  orbitEnabled: boolean;
  setOrbitEnabled: (v: boolean) => void;
  pulseVersion: number;
  triggerPulse: () => void;
  commandOpen: boolean;
  setCommandOpen: (v: boolean) => void;
}

const PortfolioContext = createContext<PortfolioContextValue | null>(null);

export function PortfolioProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [sceneMode, setSceneMode] = useState<SceneMode>("neural");
  const [orbitEnabled, setOrbitEnabled] = useState(false);
  const [pulseVersion, setPulseVersion] = useState(0);
  const [commandOpen, setCommandOpen] = useState(false);

  const triggerPulse = () => setPulseVersion((v) => v + 1);

  return (
    <PortfolioContext.Provider
      value={{
        sceneMode,
        setSceneMode,
        orbitEnabled,
        setOrbitEnabled,
        pulseVersion,
        triggerPulse,
        commandOpen,
        setCommandOpen,
      }}
    >
      {children}
    </PortfolioContext.Provider>
  );
}

export function usePortfolio() {
  const ctx = useContext(PortfolioContext);
  if (!ctx) {
    throw new Error("usePortfolio must be used inside PortfolioProvider");
  }
  return ctx;
}
