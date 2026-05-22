"use client";

import { motion } from "framer-motion";
import { ArrowRight, Play } from "lucide-react";
import Link from "next/link";

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: (delay = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: [0.23, 1, 0.32, 1], delay },
  }),
};

export default function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center overflow-hidden pt-40 pb-24"
      style={{ zIndex: 2 }}
    >
      {/* Grid overlay */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage:
            "linear-gradient(rgba(0,102,255,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(0,102,255,0.04) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
          maskImage:
            "radial-gradient(ellipse 80% 80% at 50% 50%, black, transparent)",
          WebkitMaskImage:
            "radial-gradient(ellipse 80% 80% at 50% 50%, black, transparent)",
        }}
      />

      {/* Hero glow */}
      <div
        className="absolute top-1/4 left-1/2 w-[800px] h-[600px] pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse, rgba(0,102,255,0.2) 0%, rgba(123,47,255,0.1) 40%, transparent 70%)",
          transform: "translateX(-50%)",
          animation: "hero-glow-pulse 4s ease-in-out infinite",
        }}
      />

      {/* Ambient orbs */}
      <div
        className="absolute -top-24 -left-48 w-[400px] h-[400px] rounded-full pointer-events-none"
        style={{
          background: "rgba(0,102,255,0.15)",
          filter: "blur(80px)",
        }}
      />
      <div
        className="absolute bottom-0 -right-24 w-[300px] h-[300px] rounded-full pointer-events-none"
        style={{
          background: "rgba(123,47,255,0.1)",
          filter: "blur(80px)",
        }}
      />

      <div className="container mx-auto px-6 max-w-[1280px]">
        <div className="max-w-[700px]">
          {/* Badge */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            custom={0}
            className="inline-flex items-center gap-2.5 px-5 py-2 rounded-full mb-8"
            style={{
              background: "rgba(0,102,255,0.1)",
              border: "1px solid rgba(0,102,255,0.3)",
            }}
          >
            <span
              className="w-2 h-2 rounded-full bg-cyan-aim animate-pulse-dot"
            />
            <span className="text-[13px] font-medium text-[#7AABFF]">
              Next-Generation AI Business Systems — Now Available
            </span>
          </motion.div>

          {/* Headline */}
          <motion.h1
            className="font-heading font-black leading-[1.05] tracking-[-2px] mb-7"
            style={{ fontSize: "clamp(48px, 7vw, 96px)" }}
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            custom={0.1}
          >
            <span
              className="block bg-gradient-to-br from-white via-blue-200 to-blue-300 bg-clip-text text-transparent"
            >
              AI-Powered
            </span>
            <span
              className="block bg-gradient-to-br from-white via-blue-200 to-blue-300 bg-clip-text text-transparent"
            >
              Business Systems
            </span>
            <span
              className="block bg-gradient-to-r from-cyan-aim via-blue to-violet-aim bg-clip-text text-transparent"
            >
              for the Future of Growth
            </span>
          </motion.h1>

          {/* Subheadline */}
          <motion.p
            className="subtext-lg mb-12"
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            custom={0.2}
          >
            We help businesses automate operations, scale intelligently, and
            unlock growth through AI-powered systems, automation, and consulting.
          </motion.p>

          {/* CTAs */}
          <motion.div
            className="flex flex-wrap items-center gap-4"
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            custom={0.3}
          >
            <Link href="/#contact" className="btn-primary !text-base !px-9 !py-4">
              Book a Strategy Consultation
              <ArrowRight className="w-5 h-5" />
            </Link>
            <Link href="/#ai-solutions" className="btn-secondary !text-base !px-7 !py-4">
              <Play className="w-4 h-4" />
              Explore AI Solutions
            </Link>
          </motion.div>
        </div>

        {/* Floating dashboard visual */}
        <motion.div
          initial={{ opacity: 0, x: 60 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1, ease: [0.23, 1, 0.32, 1], delay: 0.4 }}
          className="absolute right-0 top-1/2 -translate-y-1/2 w-[55%] max-w-[680px] pointer-events-none hidden lg:block"
          style={{ zIndex: 2 }}
        >
          <div className="p-6">
            <motion.div
              animate={{ y: [0, -16, 0] }}
              transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
              className="rounded-2xl overflow-hidden"
              style={{
                border: "1px solid rgba(0,229,255,0.15)",
                background: "rgba(4,13,31,0.7)",
                backdropFilter: "blur(20px)",
                boxShadow: "0 0 80px rgba(0,102,255,0.2), inset 0 0 60px rgba(0,0,0,0.3)",
              }}
            >
              {/* Window chrome */}
              <div
                className="flex items-center gap-2 px-5 py-3.5"
                style={{
                  background: "rgba(255,255,255,0.04)",
                  borderBottom: "1px solid rgba(255,255,255,0.06)",
                }}
              >
                <div className="w-2.5 h-2.5 rounded-full bg-[#FF5F57]" />
                <div className="w-2.5 h-2.5 rounded-full bg-[#FFBD2E]" />
                <div className="w-2.5 h-2.5 rounded-full bg-[#28CA42]" />
                <span className="ml-auto text-[11px] text-[#556080] tracking-widest">
                  AiM COMMAND CENTER
                </span>
              </div>

              {/* Dashboard body */}
              <div className="p-5">
                {/* Metrics */}
                <div className="grid grid-cols-3 gap-3 mb-4">
                  {[
                    { label: "Revenue Growth", value: "247%", change: "▲ 34% this month" },
                    { label: "Tasks Automated", value: "18.4K", change: "▲ 12% this week" },
                    { label: "AI Uptime", value: "99.9%", change: "● Live" },
                  ].map((m) => (
                    <div
                      key={m.label}
                      className="p-3.5 rounded-xl"
                      style={{
                        background: "rgba(255,255,255,0.03)",
                        border: "1px solid rgba(255,255,255,0.06)",
                      }}
                    >
                      <div className="text-[9px] text-[#556080] uppercase tracking-wider mb-1.5">
                        {m.label}
                      </div>
                      <div className="text-xl font-bold text-white">{m.value}</div>
                      <div className="text-[10px] text-[#28CA42] mt-0.5">{m.change}</div>
                    </div>
                  ))}
                </div>

                {/* Chart */}
                <div
                  className="p-3.5 rounded-xl mb-3"
                  style={{
                    background: "rgba(255,255,255,0.02)",
                    border: "1px solid rgba(255,255,255,0.05)",
                  }}
                >
                  <div className="text-[9px] text-[#556080] uppercase tracking-wider mb-2.5">
                    Automation Performance
                  </div>
                  <div className="flex items-end gap-1.5 h-14">
                    {[40, 65, 45, 80, 60, 90, 70].map((h, i) => (
                      <div
                        key={i}
                        className="flex-1 rounded-t"
                        style={{
                          height: `${h}%`,
                          background: "linear-gradient(to top, #0066FF, #00E5FF)",
                          opacity: i === 5 ? 1 : 0.65,
                          animationDelay: `${i * 0.05}s`,
                        }}
                      />
                    ))}
                  </div>
                </div>

                {/* Status nodes */}
                <div className="grid grid-cols-3 gap-2">
                  {[
                    { title: "Voice AI", status: "Active" },
                    { title: "CRM Sync", status: "Syncing" },
                    { title: "Lead Gen AI", status: "Running" },
                  ].map((node) => (
                    <div
                      key={node.title}
                      className="p-2.5 rounded-lg"
                      style={{
                        background: "rgba(255,255,255,0.02)",
                        border: "1px solid rgba(255,255,255,0.05)",
                      }}
                    >
                      <div className="text-[10px] font-semibold text-cyan-aim mb-1">
                        {node.title}
                      </div>
                      <div className="flex items-center gap-1 text-[10px] text-[#556080]">
                        <div className="w-1.5 h-1.5 rounded-full bg-[#28CA42] animate-pulse" />
                        {node.status}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-[#556080] text-[11px] tracking-[2px] uppercase z-[3]">
        <div
          className="w-px h-12"
          style={{
            background: "linear-gradient(to bottom, #00E5FF, transparent)",
            animation: "scroll-anim 2s ease-in-out infinite",
          }}
        />
        Scroll
      </div>
    </section>
  );
}
