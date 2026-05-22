"use client";

import { motion } from "framer-motion";
import { ReactNode } from "react";

type PillColor = "blue" | "orange" | "dark" | "dark-gold";

interface FloatingCardProps {
  label: string;
  icon: ReactNode;
  color: PillColor;
  rotation: number;
  /** Delay in seconds for the entrance + float animation */
  delay?: number;
  className?: string;
}

const colorMap: Record<PillColor, string> = {
  blue: "bg-[#3b49df] text-white",
  orange: "bg-[#e87c2a] text-white",
  dark: "bg-[#1e2240] text-[#e0c87a]",
  "dark-gold": "bg-[#1e2240] text-white",
};

export function FloatingCard({
  label,
  icon,
  color,
  rotation,
  delay = 0,
  className = "",
}: FloatingCardProps) {
  return (
    <motion.div
      className={`
        absolute flex items-center gap-3 px-6 py-3.5
        rounded-full font-bold text-[1.05rem] shadow-lg
        cursor-default select-none
        ${colorMap[color]} ${className}
      `}
      style={{ rotate: rotation }}
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{
        opacity: 1,
        scale: 1,
        y: [0, -10, 0],
      }}
      transition={{
        opacity: { duration: 0.5, delay },
        scale: { duration: 0.5, delay },
        y: {
          duration: 4,
          repeat: Infinity,
          ease: "easeInOut",
          delay: delay + 0.5,
        },
      }}
      whileHover={{ scale: 1.05, boxShadow: "0 16px 40px rgba(0,0,0,0.22)" }}
    >
      <span className="w-5 h-5 flex-shrink-0">{icon}</span>
      {label}
    </motion.div>
  );
}

/* ─── Portal / message card variant ─── */
interface PortalCardProps {
  name: string;
  message: string;
  ticketRef: string;
  timeAgo: string;
  rotation: number;
  delay?: number;
  className?: string;
}

export function PortalCard({
  name,
  message,
  ticketRef,
  timeAgo,
  rotation,
  delay = 0,
  className = "",
}: PortalCardProps) {
  return (
    <motion.div
      className={`
        absolute flex items-center gap-2.5
        bg-[#c5cef5] rounded-full px-3 py-2.5
        shadow-md cursor-default select-none max-w-[230px]
        ${className}
      `}
      style={{ rotate: rotation }}
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{
        opacity: 1,
        scale: 1,
        y: [0, -10, 0],
      }}
      transition={{
        opacity: { duration: 0.5, delay },
        scale: { duration: 0.5, delay },
        y: {
          duration: 5,
          repeat: Infinity,
          ease: "easeInOut",
          delay: delay + 0.5,
        },
      }}
      whileHover={{ scale: 1.04 }}
    >
      {/* Orange accent bar */}
      <div className="w-[3px] h-9 bg-[#e87c2a] rounded-full flex-shrink-0" />

      {/* Avatar */}
      <div className="w-9 h-9 rounded-full bg-gradient-to-br from-[#f9a875] to-[#e07040] flex items-center justify-center text-white text-sm font-bold flex-shrink-0">
        JD
      </div>

      {/* Text */}
      <div className="min-w-0">
        <p className="text-[0.72rem] font-bold text-[#2d3060] whitespace-nowrap">
          {name}
        </p>
        <p className="text-[0.65rem] text-[#5a6080] truncate max-w-[120px] leading-tight">
          {message}
        </p>
        <p className="text-[0.6rem] text-[#8892b0] mt-0.5">
          <span className="text-[#3b49df] underline">{ticketRef}</span> · {timeAgo}
        </p>
      </div>
    </motion.div>
  );
}
