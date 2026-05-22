"use client";

import { motion } from "framer-motion";
import {
  CreditCard,
  Home,
  CheckSquare,
  FileText,
} from "lucide-react";
import { FloatingCard, PortalCard } from "./FloatingCard";

export function HeroSection() {
  return (
    <section className="relative min-h-screen bg-[#f0f2f9] flex items-center justify-center px-6 py-16 overflow-hidden">
      {/* ── Background blobs ── */}
      <div
        className="pointer-events-none absolute rounded-[60%_40%_50%_50%] bg-[rgba(180,190,240,0.45)] blur-[32px]"
        style={{ width: 280, height: 190, top: -40, right: "10%" }}
      />
      <div
        className="pointer-events-none absolute rounded-[50%_60%_40%_50%] bg-[rgba(180,190,240,0.35)] blur-[32px]"
        style={{ width: 200, height: 140, bottom: 20, right: "6%" }}
      />
      <div
        className="pointer-events-none absolute rounded-full bg-[rgba(180,190,240,0.3)] blur-[28px]"
        style={{ width: 140, height: 100, top: 60, right: "36%" }}
      />
      <div
        className="pointer-events-none absolute rounded-full bg-[rgba(180,190,240,0.25)] blur-[24px]"
        style={{ width: 100, height: 75, bottom: 60, right: "28%" }}
      />

      {/* ── Main grid ── */}
      <div className="relative z-10 w-full max-w-5xl grid grid-cols-1 md:grid-cols-2 gap-12 items-center">

        {/* LEFT: Text */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
        >
          <h1 className="text-[2rem] sm:text-[2.6rem] lg:text-[3rem] font-normal text-[#1a1d2e] leading-[1.15] tracking-tight mb-5">
            A single platform to{" "}
            <strong className="font-extrabold">manage</strong> every part of
            your <strong className="font-extrabold">legal work</strong>
          </h1>
          <p className="text-[0.95rem] text-[#6b7280] leading-relaxed max-w-sm">
            Track matters, coordinate schedules, manage clients, centralize
            documents, and handle communication – all in one system.
          </p>
        </motion.div>

        {/* RIGHT: Floating pills — hidden on mobile, shown md+ */}
        <div className="relative hidden md:block h-[340px]">

          {/* Billing — top right, rotated +8° */}
          <FloatingCard
            label="Billing"
            icon={<CreditCard className="w-5 h-5" />}
            color="blue"
            rotation={8}
            delay={0.3}
            className="top-[10px] right-[10px]"
          />

          {/* Matters — middle left, rotated -10° */}
          <FloatingCard
            label="Matters"
            icon={<Home className="w-5 h-5" />}
            color="orange"
            rotation={-10}
            delay={0.5}
            className="top-[140px] left-[0px]"
          />

          {/* Portal card — middle right */}
          <PortalCard
            name="John Doe · Portal"
            message="Hey! Could you please review a document for me?"
            ticketRef="MAT-2237"
            timeAgo="2 h ago"
            rotation={-6}
            delay={0.7}
            className="top-[168px] right-[20px]"
          />

          {/* Tasks — bottom left, rotated -4° */}
          <FloatingCard
            label="Tasks"
            icon={<CheckSquare className="w-5 h-5" />}
            color="dark-gold"
            rotation={-4}
            delay={0.9}
            className="bottom-[30px] left-[60px]"
          />

          {/* Documents — bottom right, rotated +6° */}
          <FloatingCard
            label="Documents"
            icon={<FileText className="w-5 h-5" />}
            color="dark"
            rotation={6}
            delay={1.1}
            className="bottom-[20px] right-[0px]"
          />
        </div>

        {/* Mobile fallback: simplified pill row */}
        <div className="flex md:hidden flex-wrap gap-3 mt-2">
          {[
            { label: "Billing", bg: "bg-[#3b49df]", text: "text-white" },
            { label: "Matters", bg: "bg-[#e87c2a]", text: "text-white" },
            { label: "Tasks", bg: "bg-[#1e2240]", text: "text-white" },
            { label: "Documents", bg: "bg-[#1e2240]", text: "text-[#e0c87a]" },
          ].map((p) => (
            <span
              key={p.label}
              className={`${p.bg} ${p.text} text-sm font-bold px-4 py-2 rounded-full`}
            >
              {p.label}
            </span>
          ))}
        </div>

      </div>
    </section>
  );
}
