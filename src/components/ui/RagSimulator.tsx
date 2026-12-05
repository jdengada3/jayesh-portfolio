"use client";

import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  Bot,
  CheckCircle2,
  Database,
  Send,
  ShieldCheck,
  Sparkles,
} from "lucide-react";

interface QaEntry {
  id: string;
  question: string;
  answer: string;
  sources: string[];
  groundedness: string;
  latency: string;
}

const PRESET_QA: QaEntry[] = [
  {
    id: "rag-fnf",
    question:
      "How did you architect the Enterprise GenAI & RAG platform at FNF India?",
    answer:
      "At FNF India, I architected an end-to-end enterprise RAG platform using Azure OpenAI, Azure AI Search, and .NET Core Web APIs with Angular workflows. Unstructured documents are ingested automatically via Azure Blob Storage and Azure Logic Apps, chunked with domain-aware boundaries, embedded, and indexed for hybrid semantic + keyword search—enforcing access control, low latency, and cost-efficient inference.",
    sources: ["FNF India · Enterprise RAG", "Azure AI Search", ".NET Core API"],
    groundedness: "99.1%",
    latency: "420ms",
  },
  {
    id: "hallucination",
    question:
      "How do you evaluate LLM quality and prevent hallucinations in production?",
    answer:
      "I treat evaluation as a first-class engineering gate—not an afterthought. I apply LLM-as-a-Judge pipelines measuring groundedness, context relevance, and hallucination rates, paired with strict source-citation binding, Azure Application Insights distributed tracing, and token-cost telemetry so every response is auditable in regulated environments.",
    sources: ["Trustworthy AI", "LLM-as-a-Judge", "App Insights"],
    groundedness: "98.7%",
    latency: "380ms",
  },
  {
    id: "knovos-ocr",
    question:
      "How did you achieve the ~70% performance gain on Knovos' eDiscovery OCR engine?",
    answer:
      "At Knovos, I redesigned the document processing and text extraction pipelines using multithreaded C#/.NET workflows for parallel OCR extraction, embedded text parsing, and file-system–level optimizations, while tightening integration between search indexers, searchers, and analysis subsystems.",
    sources: ["Knovos · eDiscovery", "Multithreaded OCR", "Search Indexing"],
    groundedness: "99.4%",
    latency: "310ms",
  },
  {
    id: "calpine",
    question:
      "How did you design Calpine Energy Solutions for high-throughput events?",
    answer:
      "For Calpine Energy Solutions at HansIT Serv, I led the backend and cloud architecture using .NET 8 microservices, Angular, Azure Service Bus, and Queues for asynchronous Pub/Sub event processing, backed by Cosmos DB and Blob Storage with full observability in Application Insights.",
    sources: ["HansIT · Calpine Energy", ".NET 8", "Azure Service Bus"],
    groundedness: "99.0%",
    latency: "350ms",
  },
];

const TRACE_STEPS = [
  "Embedding Query",
  "Hybrid Vector Search",
  "Groundedness Gate",
  "Streaming Answer",
];

export default function RagSimulator() {
  const [selected, setSelected] = useState<QaEntry>(PRESET_QA[0]);
  const [customInput, setCustomInput] = useState("");
  const [traceIndex, setTraceIndex] = useState(3);
  const [displayedText, setDisplayedText] = useState(PRESET_QA[0].answer);
  const [isStreaming, setIsStreaming] = useState(false);

  const runSimulation = (entry: QaEntry) => {
    setSelected(entry);
    setIsStreaming(true);
    setDisplayedText("");
    setTraceIndex(0);
  };

  useEffect(() => {
    if (!isStreaming) return;

    const t1 = setTimeout(() => setTraceIndex(1), 160);
    const t2 = setTimeout(() => setTraceIndex(2), 340);
    const t3 = setTimeout(() => setTraceIndex(3), 520);

    let charIdx = 0;
    const streamTimer = setTimeout(() => {
      const interval = setInterval(() => {
        charIdx += 6;
        if (charIdx >= selected.answer.length) {
          setDisplayedText(selected.answer);
          setIsStreaming(false);
          clearInterval(interval);
        } else {
          setDisplayedText(selected.answer.slice(0, charIdx));
        }
      }, 16);
      return () => clearInterval(interval);
    }, 540);

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
      clearTimeout(streamTimer);
    };
  }, [isStreaming, selected]);

  const handleCustomSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const q = customInput.trim();
    if (!q) return;

    const lower = q.toLowerCase();
    const matched =
      PRESET_QA.find((item) =>
        lower.includes("ocr") || lower.includes("knovos")
          ? item.id === "knovos-ocr"
          : lower.includes("calpine") || lower.includes("service bus") || lower.includes(".net")
          ? item.id === "calpine"
          : lower.includes("judge") || lower.includes("hallucination") || lower.includes("eval")
          ? item.id === "hallucination"
          : item.id === "rag-fnf"
      ) ?? PRESET_QA[0];

    runSimulation({
      ...matched,
      id: `custom-${Date.now()}`,
      question: q,
    });
    setCustomInput("");
  };

  return (
    <section id="ask-ai" className="relative py-24 px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45 }}
          className="max-w-3xl"
        >
          <div className="font-mono text-xs uppercase tracking-[0.2em] text-cyan-400 mb-3">
            02.5 // Live RAG Simulator
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white">
            Ask Jayesh AI
          </h2>
          <p className="mt-4 text-base sm:text-lg text-slate-300">
            Test a simulated grounded-RAG query over Jayesh’s real engineering
            history—complete with retrieval trace, groundedness score, and
            source citations.
          </p>
        </motion.div>

        <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Left: Prompt Suggestions */}
          <div className="lg:col-span-5 space-y-3">
            <div className="font-mono text-xs uppercase tracking-wider text-slate-400 mb-2">
              Sample Architectural Queries
            </div>
            {PRESET_QA.map((item) => {
              const active = selected.question === item.question;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => runSimulation(item)}
                  className={`w-full text-left rounded-2xl border p-4 transition-all ${
                    active
                      ? "border-cyan-400/50 bg-cyan-400/12 text-white"
                      : "border-white/10 bg-[#070d1a]/75 text-slate-300 hover:border-white/25 hover:text-white"
                  }`}
                >
                  <div className="flex items-start gap-2.5">
                    <Sparkles className="h-4 w-4 text-cyan-400 shrink-0 mt-0.5" />
                    <span className="text-sm font-medium leading-snug">
                      {item.question}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Right: Terminal Output */}
          <div className="lg:col-span-7 rounded-3xl border border-white/12 bg-[#060b16]/90 backdrop-blur-2xl p-6 sm:p-7 flex flex-col justify-between">
            <div>
              {/* Trace Pipeline Bar */}
              <div className="flex flex-wrap items-center gap-2 pb-4 border-b border-white/10">
                {TRACE_STEPS.map((step, i) => {
                  const done = traceIndex >= i;
                  return (
                    <span
                      key={step}
                      className={`inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1 font-mono text-[11px] border transition-colors ${
                        done
                          ? "border-emerald-400/35 bg-emerald-400/10 text-emerald-200"
                          : "border-white/10 bg-white/[0.02] text-slate-500"
                      }`}
                    >
                      <CheckCircle2 className="h-3 w-3" />
                      {step}
                    </span>
                  );
                })}
              </div>

              {/* Active Query */}
              <div className="mt-5 flex items-start gap-3">
                <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-indigo-500/20 border border-indigo-400/30 text-indigo-300 shrink-0">
                  <Database className="h-4 w-4" />
                </div>
                <div className="text-sm font-semibold text-white pt-1">
                  {selected.question}
                </div>
              </div>

              {/* Streamed Response */}
              <div className="mt-5 flex items-start gap-3">
                <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-cyan-400/15 border border-cyan-400/30 text-cyan-300 shrink-0">
                  <Bot className="h-4 w-4" />
                </div>
                <div className="flex-1">
                  <p className="text-sm sm:text-base text-slate-200 leading-relaxed min-h-[96px]">
                    {displayedText}
                    {isStreaming && (
                      <span className="inline-block w-2 h-4 ml-1 bg-cyan-400 animate-pulse align-middle" />
                    )}
                  </p>

                  {/* Citations & Telemetry */}
                  <div className="mt-5 flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-white/10">
                    <div className="flex flex-wrap gap-1.5">
                      {selected.sources.map((src) => (
                        <span
                          key={src}
                          className="rounded-md border border-cyan-400/25 bg-cyan-400/10 px-2 py-0.5 font-mono text-[11px] text-cyan-200"
                        >
                          [{src}]
                        </span>
                      ))}
                    </div>

                    <div className="flex items-center gap-3 font-mono text-[11px] text-slate-400">
                      <span className="inline-flex items-center gap-1 text-emerald-300">
                        <ShieldCheck className="h-3.5 w-3.5" />
                        Grounded: {selected.groundedness}
                      </span>
                      <span>•</span>
                      <span>{selected.latency}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Custom Query Input */}
            <form onSubmit={handleCustomSubmit} className="mt-6 flex gap-2">
              <input
                type="text"
                value={customInput}
                onChange={(e) => setCustomInput(e.target.value)}
                placeholder="Ask about RAG, Azure OpenAI, .NET 8, or OCR..."
                className="flex-1 rounded-xl border border-white/12 bg-[#04070d] px-4 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-cyan-400/50 focus:outline-none"
              />
              <button
                type="submit"
                className="inline-flex items-center gap-1.5 rounded-xl bg-cyan-400 hover:bg-cyan-300 px-4 py-2.5 text-xs font-semibold text-slate-950 transition-colors"
              >
                <Send className="h-3.5 w-3.5" />
                Ask
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
