"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import Link from "next/link";

const steps = [
  {
    num: "01",
    title: "Discovery & Audit",
    desc: "Deep-dive assessment of your current operations, technology stack, and AI readiness. We identify the highest-leverage automation opportunities.",
    color: "#00E5FF",
    borderColor: "rgba(0,229,255,0.4)",
  },
  {
    num: "02",
    title: "Strategy Design",
    desc: "Custom AI implementation roadmap with prioritized initiatives, ROI projections, technology recommendations, and a 90-day execution plan.",
    color: "#3385FF",
    borderColor: "rgba(0,102,255,0.4)",
  },
  {
    num: "03",
    title: "AI Implementation",
    desc: "Hands-on deployment of AI systems, automation workflows, and intelligent tools — integrated seamlessly with your existing technology stack.",
    color: "#7B2FFF",
    borderColor: "rgba(123,47,255,0.4)",
  },
  {
    num: "04",
    title: "Optimize & Scale",
    desc: "Continuous monitoring, performance optimization, and strategic scaling of AI systems to compound returns as your business grows.",
    color: "#FF6B1A",
    borderColor: "rgba(255,107,26,0.4)",
  },
];

export default function Consulting() {
  return (
    <section id="consulting" className="py-32 relative" style={{ zIndex: 2 }}>
      <div className="max-w-[1280px] mx-auto px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <div className="section-tag">AI Consulting</div>
          <h2 className="heading-lg">
            From Vision to<br />Operational AI Reality
          </h2>
          <p className="subtext max-w-xl mx-auto mt-5">
            Our structured consulting engagement transforms your business through
            a proven four-phase AI implementation framework.
          </p>
        </motion.div>

        {/* Process steps */}
        <div className="relative">
          {/* Connector line (desktop) */}
          <div
            className="absolute top-9 left-[10%] right-[10%] h-px hidden md:block pointer-events-none"
            style={{
              background: "linear-gradient(90deg, transparent, #0066FF, #00E5FF, #7B2FFF, transparent)",
            }}
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {steps.map((step, i) => (
              <motion.div
                key={step.num}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.12, duration: 0.7 }}
                className="text-center px-5 py-5"
              >
                <div
                  className="w-[72px] h-[72px] rounded-full mx-auto mb-5 flex items-center justify-center text-2xl font-black font-heading relative z-[1]"
                  style={{
                    background: "rgba(255,255,255,0.04)",
                    border: `1px solid ${step.borderColor}`,
                    color: step.color,
                    backdropFilter: "blur(20px)",
                  }}
                >
                  {step.num}
                </div>
                <h3 className="text-[17px] font-bold text-[#F0F4FF] mb-3">{step.title}</h3>
                <p className="text-[13px] text-[#8899BB] leading-[1.7]">{step.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          className="text-center mt-16"
        >
          <p className="subtext max-w-md mx-auto mb-8">
            Ready to build your AI-powered business infrastructure?
          </p>
          <Link href="/#contact" className="btn-primary !text-base !px-12 !py-5">
            Schedule Your AI Growth Consultation
            <ArrowRight className="w-5 h-5" />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
