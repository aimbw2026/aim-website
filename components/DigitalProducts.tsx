"use client";

import { motion } from "framer-motion";
import Link from "next/link";

const products = [
  {
    emoji: "📚",
    title: "AI Business Operations Toolkit",
    desc: "Complete SOP library, workflow templates, and AI implementation playbook for scaling teams. 200+ pages of ready-to-deploy frameworks.",
    price: "$297",
    badge: "Bestseller",
    colorA: "rgba(0,102,255,0.3)",
    colorB: "rgba(0,229,255,0.15)",
  },
  {
    emoji: "⚡",
    title: "AI Prompt Master Pack",
    desc: "500+ enterprise-grade AI prompts across sales, marketing, operations, HR, and finance. Plug-and-play for ChatGPT, Claude, and Gemini.",
    price: "$197",
    badge: "Most Popular",
    colorA: "rgba(123,47,255,0.3)",
    colorB: "rgba(0,102,255,0.15)",
  },
  {
    emoji: "🗺️",
    title: "AI Implementation Roadmap",
    desc: "Step-by-step AI transformation guide with assessment tools, vendor comparison matrices, ROI calculators, and 90-day rollout plans.",
    price: "$147",
    badge: "New Release",
    colorA: "rgba(0,229,255,0.2)",
    colorB: "rgba(0,102,255,0.1)",
  },
  {
    emoji: "🔄",
    title: "AI Workflow System Bundle",
    desc: "Pre-built automation workflows for n8n, Make, and Zapier. 50+ ready-to-import templates for the most common business processes.",
    price: "$397",
    badge: "Enterprise",
    colorA: "rgba(255,107,26,0.25)",
    colorB: "rgba(123,47,255,0.15)",
  },
  {
    emoji: "📊",
    title: "Business Intelligence Dashboard Kit",
    desc: "AI-ready BI dashboard templates for real-time KPI tracking, sales forecasting, and operational analytics visualization.",
    price: "$247",
    badge: "Coming Soon",
    colorA: "rgba(40,202,66,0.2)",
    colorB: "rgba(0,229,255,0.1)",
  },
  {
    emoji: "🎯",
    title: "AI Growth Playbook",
    desc: "The definitive guide to AI-driven business growth — strategy frameworks, case studies, and tactical execution plans for leaders.",
    price: "$97",
    badge: "Strategy",
    colorA: "rgba(0,102,255,0.2)",
    colorB: "rgba(123,47,255,0.1)",
  },
];

export default function DigitalProducts() {
  return (
    <section id="products" className="py-32 relative" style={{ zIndex: 2 }}>
      <div className="max-w-[1280px] mx-auto px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <div className="section-tag">Digital Products</div>
          <h2 className="heading-lg">
            Premium AI Resources<br />Ready to Deploy
          </h2>
          <p className="subtext max-w-xl mx-auto mt-5">
            Enterprise-grade digital products, toolkits, and frameworks
            engineered to accelerate your AI transformation immediately.
          </p>
        </motion.div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {products.map((p, i) => (
            <motion.div
              key={p.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: (i % 3) * 0.1, duration: 0.7 }}
              className="product-card group"
            >
              {/* Card header */}
              <div
                className="h-36 flex items-center justify-center text-5xl relative overflow-hidden"
                style={{
                  background: `linear-gradient(135deg, ${p.colorA}, ${p.colorB})`,
                }}
              >
                {p.emoji}
                <span
                  className="absolute top-3 right-3 px-2.5 py-1 rounded-full text-[11px] text-[#8899BB]"
                  style={{
                    background: "rgba(0,0,0,0.5)",
                    border: "1px solid rgba(255,255,255,0.1)",
                  }}
                >
                  {p.badge}
                </span>
              </div>

              {/* Card body */}
              <div className="p-6">
                <h3 className="text-[17px] font-bold text-[#F0F4FF] mb-2">{p.title}</h3>
                <p className="text-[13px] text-[#8899BB] leading-[1.6] mb-5">{p.desc}</p>
                <div className="flex items-center justify-between">
                  <div>
                    <span className="text-xl font-black text-cyan-aim">{p.price}</span>
                    <span className="text-xs text-[#556080] ml-1.5">one-time</span>
                  </div>
                  <Link href="/#contact" className="btn-ghost">
                    Get Access
                  </Link>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
