"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  Check,
  Copy,
  Mail,
  Phone,
  Send,
} from "lucide-react";
import { PROFILE } from "@/data/profile";

function LinkedInIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
    </svg>
  );
}

export default function ContactSection() {
  const [copied, setCopied] = useState(false);
  const [name, setName] = useState("");
  const [subject, setSubject] = useState("GenAI Architecture Inquiry");
  const [message, setMessage] = useState("");

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback ignored if clipboard blocked
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const mailtoSubject = encodeURIComponent(
      `${subject}${name ? ` — from ${name}` : ""}`
    );
    const mailtoBody = encodeURIComponent(
      message || "Hi Jayesh, I'd love to connect regarding an AI engineering / architecture opportunity."
    );
    window.location.href = `mailto:${PROFILE.email}?subject=${mailtoSubject}&body=${mailtoBody}`;
  };

  return (
    <footer
      id="contact"
      className="relative pt-24 pb-12 px-4 sm:px-6 lg:px-8 border-t border-white/10"
    >
      <div className="mx-auto max-w-7xl">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left Info */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-6"
          >
            <div className="font-mono text-xs uppercase tracking-[0.2em] text-cyan-400 mb-3">
              06 // Connect
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white">
              Let’s Architect Production AI Together
            </h2>
            <p className="mt-4 text-base text-slate-300 leading-relaxed max-w-xl">
              Open to GenAI Architect, Staff AI Engineer, and Lead AI Engineer
              roles, as well as enterprise AI architecture consulting.
            </p>

            <div className="mt-8 space-y-3">
              <div className="flex flex-wrap items-center gap-3">
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="inline-flex items-center gap-2.5 rounded-xl border border-white/12 bg-white/[0.04] hover:border-cyan-400/40 px-4 py-3 text-sm text-white transition-colors"
                >
                  <Mail className="h-4 w-4 text-cyan-400" />
                  {PROFILE.email}
                </a>

                <button
                  type="button"
                  onClick={copyEmail}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-white/12 bg-white/[0.03] hover:bg-white/[0.08] px-3.5 py-3 text-xs font-mono text-slate-300 transition-colors"
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-emerald-400" />
                      Copied
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      Copy
                    </>
                  )}
                </button>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <a
                  href={PROFILE.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl border border-white/12 bg-white/[0.04] hover:border-cyan-400/40 px-4 py-3 text-sm text-slate-200 transition-colors"
                >
                  <LinkedInIcon className="h-4 w-4 text-cyan-400" />
                  linkedin.com/in/jdengada
                </a>

                <a
                  href={`tel:${PROFILE.phone.replace(/\s+/g, "")}`}
                  className="inline-flex items-center gap-2 rounded-xl border border-white/12 bg-white/[0.04] hover:border-cyan-400/40 px-4 py-3 text-sm text-slate-200 transition-colors"
                >
                  <Phone className="h-4 w-4 text-indigo-400" />
                  {PROFILE.phone}
                </a>
              </div>
            </div>
          </motion.div>

          {/* Right Form */}
          <motion.form
            onSubmit={handleSubmit}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="lg:col-span-6 rounded-3xl border border-white/12 bg-[#070d1a]/85 backdrop-blur-xl p-6 sm:p-8 space-y-4"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block font-mono text-xs text-slate-400 mb-1.5">
                  Your Name
                </label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Alex Rivera"
                  className="w-full rounded-xl border border-white/12 bg-[#04070d]/80 px-4 py-2.5 text-sm text-white placeholder:text-slate-600 focus:border-cyan-400/60 focus:outline-none"
                />
              </div>
              <div>
                <label className="block font-mono text-xs text-slate-400 mb-1.5">
                  Topic
                </label>
                <input
                  type="text"
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  className="w-full rounded-xl border border-white/12 bg-[#04070d]/80 px-4 py-2.5 text-sm text-white focus:border-cyan-400/60 focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label className="block font-mono text-xs text-slate-400 mb-1.5">
                Message
              </label>
              <textarea
                rows={4}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Tell me about your AI platform, architecture challenge, or role..."
                className="w-full rounded-xl border border-white/12 bg-[#04070d]/80 px-4 py-3 text-sm text-white placeholder:text-slate-600 focus:border-cyan-400/60 focus:outline-none resize-none"
              />
            </div>

            <button
              type="submit"
              className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-cyan-400 to-sky-400 px-6 py-3.5 text-sm font-semibold text-slate-950 hover:shadow-[0_0_28px_rgba(34,211,238,0.4)] transition-all"
            >
              <Send className="h-4 w-4" />
              Send Message via Email
            </button>
          </motion.form>
        </div>

        {/* Bottom Bar */}
        <div className="mt-16 pt-8 border-t border-white/8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-slate-500">
          <div>
            © 2026 {PROFILE.name}. Built with Next.js,
            Three.js & React Three Fiber.
          </div>
          <div>{PROFILE.location}</div>
        </div>
      </div>
    </footer>
  );
}
