"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

const services = [
  {
    emoji: "🎙️",
    title: "AI Voice Systems",
    desc: "Deploy intelligent voice AI agents that handle inbound calls, qualify leads, book appointments, and engage customers 24/7 with natural language precision.",
    benefits: ["24/7 automated call handling", "Natural language processing", "CRM integration & lead capture"],
    color: "#00E5FF",
    bgColor: "rgba(0,229,255,0.1)",
    borderColor: "rgba(0,229,255,0.2)",
    cardAccent: "rgba(0,229,255,0.08)",
  },
  {
    emoji: "⚡",
    title: "AI Business Automation",
    desc: "Eliminate manual work with intelligent automation systems that handle repetitive tasks, data processing, and business workflows across your entire operation.",
    benefits: ["End-to-end workflow automation", "Data pipeline management", "Cross-platform integrations"],
    color: "#3385FF",
    bgColor: "rgba(0,102,255,0.1)",
    borderColor: "rgba(0,102,255,0.2)",
    cardAccent: "rgba(0,102,255,0.08)",
  },
  {
    emoji: "🧠",
    title: "AI Consulting",
    desc: "Strategic AI roadmapping and implementation consulting that helps organizations identify, design, and deploy AI at scale with measurable returns.",
    benefits: ["AI readiness assessment", "Custom implementation roadmap", "Ongoing strategic advisory"],
    color: "#7B2FFF",
    bgColor: "rgba(123,47,255,0.1)",
    borderColor: "rgba(123,47,255,0.2)",
    cardAccent: "rgba(123,47,255,0.08)",
  },
  {
    emoji: "📢",
    title: "Marketing & Content Automation",
    desc: "AI-powered content creation, campaign management, and marketing automation that scales your brand presence effortlessly across every channel.",
    benefits: ["AI content generation at scale", "Automated campaign management", "Multi-channel distribution"],
    color: "#FF6B1A",
    bgColor: "rgba(255,107,26,0.1)",
    borderColor: "rgba(255,107,26,0.2)",
    cardAccent: "rgba(255,107,26,0.06)",
  },
  {
    emoji: "📋",
    title: "SOP & Operations Systems",
    desc: "Build airtight operational frameworks with AI-enhanced standard operating procedures and workflow documentation systems that scale with your team.",
    benefits: ["Digital SOP development", "Process optimization audits", "Training system integration"],
    color: "#00B8CC",
    bgColor: "rgba(0,184,204,0.1)",
    borderColor: "rgba(0,184,204,0.2)",
    cardAccent: "rgba(0,229,255,0.05)",
  },
  {
    emoji: "🎯",
    title: "AI Lead Generation",
    desc: "Intelligent prospecting systems that identify, qualify, and engage your ideal customers with precision targeting and AI-powered outreach sequences.",
    benefits: ["AI prospect identification", "Automated outreach sequences", "Lead scoring & qualification"],
    color: "#28CA42",
    bgColor: "rgba(40,202,66,0.1)",
    borderColor: "rgba(40,202,66,0.2)",
    cardAccent: "rgba(40,202,66,0.06)",
  },
  {
    emoji: "🛒",
    title: "E-Commerce Automation",
    desc: "Automate your entire e-commerce operation from inventory management to order fulfillment, pricing optimization, and personalized customer communication.",
    benefits: ["Inventory & fulfillment automation", "AI-powered pricing engine", "Customer journey automation"],
    color: "#5599FF",
    bgColor: "rgba(85,153,255,0.1)",
    borderColor: "rgba(85,153,255,0.2)",
    cardAccent: "rgba(0,102,255,0.06)",
  },
  {
    emoji: "💬",
    title: "AI Customer Support Systems",
    desc: "Deploy AI-powered support agents that resolve inquiries instantly, escalate intelligently, and learn continuously from real-world interactions.",
    benefits: ["Multi-channel AI support", "Intelligent escalation routing", "Knowledge base automation"],
    color: "#9B6FFF",
    bgColor: "rgba(155,111,255,0.1)",
    borderColor: "rgba(155,111,255,0.2)",
    cardAccent: "rgba(123,47,255,0.06)",
  },
  {
    emoji: "🔄",
    title: "AI Workflow Optimization",
    desc: "Analyze, redesign, and optimize existing business workflows using AI-driven insights, intelligent process automation, and continuous performance monitoring.",
    benefits: ["Workflow gap analysis", "AI process redesign", "Performance monitoring & tuning"],
    color: "#00CCDD",
    bgColor: "rgba(0,204,221,0.1)",
    borderColor: "rgba(0,204,221,0.2)",
    cardAccent: "rgba(0,229,255,0.04)",
  },
  {
    emoji: "📦",
    title: "Digital Product Systems",
    desc: "Build, launch, and scale digital product businesses with AI-powered creation, distribution, and monetization infrastructure built for passive growth.",
    benefits: ["Digital product architecture", "Automated delivery systems", "Revenue optimization AI"],
    color: "#FF8C40",
    bgColor: "rgba(255,140,64,0.1)",
    borderColor: "rgba(255,140,64,0.2)",
    cardAccent: "rgba(255,107,26,0.05)",
  },
];

export default function Services() {
  return (
    <section id="services" className="py-32 relative" style={{ zIndex: 2 }}>
      <div className="max-w-[1280px] mx-auto px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <div className="section-tag">Core Services</div>
          <h2 className="heading-lg">
            AI Systems Built<br />for Real Business Results
          </h2>
          <p className="subtext max-w-xl mx-auto mt-5">
            From intelligent automation to enterprise AI consulting, we deliver
            end-to-end solutions that transform how your business operates.
          </p>
        </motion.div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {services.map((s, i) => (
            <motion.div
              key={s.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: (i % 3) * 0.1, duration: 0.7 }}
              className="service-card group"
              style={{ "--card-accent": s.cardAccent } as React.CSSProperties}
            >
              {/* Hover gradient overlay */}
              <div
                className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-400 pointer-events-none"
                style={{
                  background: `linear-gradient(135deg, ${s.cardAccent} 0%, transparent 60%)`,
                }}
              />

              <div
                className="w-[60px] h-[60px] rounded-2xl flex items-center justify-center text-[28px] mb-6 relative transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-6"
                style={{
                  background: s.bgColor,
                  border: `1px solid ${s.borderColor}`,
                }}
              >
                {s.emoji}
              </div>

              <h3 className="text-xl font-bold text-[#F0F4FF] mb-3">{s.title}</h3>
              <p className="text-[14px] text-[#8899BB] leading-[1.7] mb-5">{s.desc}</p>

              <ul className="list-none mb-6">
                {s.benefits.map((b) => (
                  <li
                    key={b}
                    className="text-[13px] text-[#8899BB] py-1 flex items-center gap-2"
                  >
                    <span
                      className="w-1.5 h-1.5 rounded-full flex-shrink-0"
                      style={{ background: s.color }}
                    />
                    {b}
                  </li>
                ))}
              </ul>

              <div className="flex items-center gap-1.5 text-[13px] text-[#556080] group-hover:text-cyan-aim group-hover:gap-3 transition-all duration-300">
                Learn More <ArrowRight className="w-4 h-4" />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
