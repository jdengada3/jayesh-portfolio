"use client";

import dynamic from "next/dynamic";

const NeuralScene = dynamic(() => import("./NeuralScene"), {
  ssr: false,
  loading: () => (
    <div
      className="fixed inset-0 z-0 bg-[#04070d]"
      style={{
        backgroundImage:
          "radial-gradient(circle at 72% 28%, rgba(34, 211, 238, 0.12), transparent 45%), radial-gradient(circle at 22% 75%, rgba(99, 102, 241, 0.1), transparent 50%)",
      }}
    />
  ),
});

export default function SceneWrapper() {
  return <NeuralScene />;
}
