"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const solutions = [
  {
    emoji: "🎙️",
    title: "Voice AI Agents",
    desc: "Human-quality AI voice agents handling calls, bookings, and customer interactions around the clock.",
    color: "#00E5FF",
    bg: "rgba(0,229,255,0.1)",
    border: "rgba(0,229,255,0.2)",
    flow: [
      { num: "1", title: "Inbound Call Received", desc: "AI agent answers instantly, 24/7" },
      { num: "2", title: "Natural Language Processing", desc: "Intent detection & context understanding" },
      { num: "3", title: "Intelligent Response", desc: "Personalized conversation flow executed" },
      { num: "4", title: "CRM Update & Follow-up", desc: "Data captured, next step automated" },
    ],
  },
  {
    emoji: "🤖",
    title: "Autonomous AI Agents",
    desc: "Multi-step AI agents that research, analyze, execute tasks, and report results independently.",
    color: "#3385FF",
    bg: "rgba(0,102,255,0.1)",
    border: "rgba(0,102,255,0.2)",
    flow: [
      { num: "1", title: "Task Assignment", desc: "Goal defined with success criteria" },
      { num: "2", title: "Research & Analysis", desc: "Agent gathers and processes relevant data" },
      { num: "3", title: "Autonomous Execution", desc: "Actions taken across connected systems" },
      { num: "4", title: "Report & Optimize", desc: "Results delivered with improvement insights" },
    ],
  },
  {
    emoji: "📅",
    title: "AI Scheduling Systems",
    desc: "Intelligent scheduling that handles bookings, reminders, rescheduling, and calendar optimization.",
    color: "#7B2FFF",
    bg: "rgba(123,47,255,0.1)",
    border: "rgba(123,47,255,0.2)",
    flow: [
      { num: "1", title: "Booking Request Received", desc: "Multi-channel intake captured" },
      { num: "2", title: "Availability Intelligence", desc: "AI finds optimal time slots" },
      { num: "3", title: "Confirmation & Reminders", desc: "Automated sequences deployed" },
      { num: "4", title: "Reschedule & Follow-up", desc: "No-shows handled autonomously" },
    ],
  },
  {
    emoji: "🔗",
    title: "CRM & Pipeline Automation",
    desc: "Fully automated CRM workflows — lead capture, pipeline management, follow-up sequences.",
    color: "#28CA42",
    bg: "rgba(40,202,66,0.1)",
    border: "rgba(40,202,66,0.2)",
    flow: [
      { num: "1", title: "Lead Captured", desc: "From any channel, instantly enriched" },
      { num: "2", title: "AI Lead Scoring", desc: "Qualified and prioritized automatically" },
      { num: "3", title: "Outreach Sequence", desc: "Personalized follow-up deployed" },
      { num: "4", title: "Pipeline Progression", desc: "CRM updated at every stage" },
    ],
  },
  {
    emoji: "📊",
    title: "AI Business Intelligence",
    desc: "Real-time dashboards and predictive analytics powered by AI for smarter business decisions.",
    color: "#FF6B1A",
    bg: "rgba(255,107,26,0.1)",
    border: "rgba(255,107,26,0.2)",
    flow: [
      { num: "1", title: "Data Aggregation", desc: "All business data unified in real-time" },
      { num: "2", title: "AI Analysis Engine", desc: "Pattern recognition and trend detection" },
      { num: "3", title: "Predictive Modeling", desc: "Forecasts generated with confidence scores" },
      { num: "4", title: "Actionable Insights", desc: "Recommendations surfaced to decision-makers" },
    ],
  },
  {
    emoji: "💡",
    title: "AI Customer Support",
    desc: "Omnichannel AI support agents that learn, adapt, and deliver exceptional customer experiences.",
    color: "#00B8CC",
    bg: "rgba(0,184,204,0.1)",
    border: "rgba(0,184,204,0.2)",
    flow: [
      { num: "1", title: "Support Request Received", desc: "Email, chat, SMS unified intake" },
      { num: "2", title: "Intent Classification", desc: "Issue categorized and routed" },
      { num: "3", title: "AI Resolution", desc: "Answer generated from knowledge base" },
      { num: "4", title: "Human Escalation", desc: "Complex cases escalated intelligently" },
    ],
  },
];

export default function AISolutions() {
  const [active, setActive] = useState(1);
  const current = solutions[active];

  return (
    <section id="ai-solutions" className="py-32 relative" style={{ zIndex: 2 }}>
      <div className="max-w-[1280px] mx-auto px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <div className="section-tag">AI Solutions</div>
          <h2 className="heading-lg">
            Enterprise AI Infrastructure<br />for Modern Operations
          </h2>
          <p className="subtext max-w-xl mx-auto mt-5">
            Advanced AI systems working in harmony — from voice agents to
            intelligent dashboards — creating a fully connected operational
            command center.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Solutions list */}
          <div className="flex flex-col gap-4">
            {solutions.map((s, i) => (
              <motion.div
                key={s.title}
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                onClick={() => setActive(i)}
                className="flex items-center gap-5 px-7 py-6 rounded-xl border cursor-pointer transition-all duration-300"
                style={{
                  background: active === i ? "rgba(0,229,255,0.05)" : "rgba(255,255,255,0.04)",
                  border: `1px solid ${active === i ? "rgba(0,229,255,0.3)" : "rgba(255,255,255,0.08)"}`,
                  backdropFilter: "blur(20px)",
                  transform: active === i ? "translateX(8px)" : "translateX(0)",
                }}
              >
                <div
                  className="w-12 h-12 rounded-xl flex items-center justify-center text-xl flex-shrink-0"
                  style={{ background: s.bg, border: `1px solid ${s.border}` }}
                >
                  {s.emoji}
                </div>
                <div>
                  <h4 className="text-base font-semibold text-[#F0F4FF] mb-1">{s.title}</h4>
                  <p className="text-[13px] text-[#8899BB] leading-[1.5]">{s.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Diagram */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            <div
              className="rounded-3xl p-8"
              style={{
                border: "1px solid rgba(0,229,255,0.15)",
                background: "rgba(4,13,31,0.8)",
                backdropFilter: "blur(20px)",
                boxShadow: "0 0 60px rgba(0,229,255,0.1)",
              }}
            >
              <div className="text-[11px] text-cyan-aim tracking-[2px] uppercase mb-6">
                ⬢ AI WORKFLOW ENGINE — LIVE
              </div>

              <AnimatePresence mode="wait">
                <motion.div
                  key={active}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.4 }}
                  className="flex flex-col gap-3"
                >
                  {current.flow.map((step, i) => (
                    <div key={step.num}>
                      <div
                        className="flex items-center gap-4 p-3.5 rounded-xl"
                        style={{
                          background: "rgba(255,255,255,0.03)",
                          border: "1px solid rgba(255,255,255,0.05)",
                        }}
                      >
                        <div
                          className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0"
                          style={{
                            background: `linear-gradient(135deg, ${current.color}, #7B2FFF)`,
                          }}
                        >
                          {step.num}
                        </div>
                        <div>
                          <h5 className="text-[13px] font-semibold text-[#F0F4FF]">
                            {step.title}
                          </h5>
                          <p className="text-[11px] text-[#556080]">{step.desc}</p>
                        </div>
                      </div>
                      {i < current.flow.length - 1 && (
                        <div
                          className="w-px h-4 ml-4"
                          style={{
                            background: `linear-gradient(to bottom, ${current.color}, #7B2FFF)`,
                            opacity: 0.4,
                          }}
                        />
                      )}
                    </div>
                  ))}
                </motion.div>
              </AnimatePresence>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
