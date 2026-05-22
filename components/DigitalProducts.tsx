"use client";

import { motion } from "framer-motion";
import Link from "next/link";

const products = [
  {
    emoji: "📚",
    title: "AI Business Operations Toolkit",
    desc: "Complete SOP library, workflow templates, and AI implementation playbook for scaling teams. 200+ pages of ready-to-deploy frameworks.",
    badge: "Bestseller",
    colorA: "rgba(0,102,255,0.3)",
    colorB: "rgba(0,229,255,0.15)",
  },
  {
    emoji: "⚡",
    title: "AI Prompt Master Pack",
    desc: "500+ enterprise-grade AI prompts across sales, marketing, operations, HR, and finance. Plug-and-play for ChatGPT, Claude, and Gemini.",
    badge: "Most Popular",
    colorA: "rgba(123,47,255,0.3)",
    colorB: "rgba(0,102,255,0.15)",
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
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 max-w-[860px] mx-auto">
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
                <div className="flex items-center justify-end">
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
