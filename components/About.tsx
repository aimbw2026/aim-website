"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import Link from "next/link";

const values = [
  { emoji: "🎯", title: "Results-Driven", desc: "Every system we build is measured by tangible business outcomes." },
  { emoji: "🔬", title: "Innovation-First", desc: "Deploying frontier AI technology before the market catches on." },
  { emoji: "🤝", title: "Strategic Partner", desc: "We operate as an extension of your executive leadership team." },
  { emoji: "⚡", title: "Speed to Value", desc: "From strategy to deployment in weeks, not months." },
];

export default function About() {
  return (
    <section id="about" className="py-32 relative" style={{ zIndex: 2 }}>
      <div className="max-w-[1280px] mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          {/* Visual card */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <div
              className="p-10 rounded-3xl"
              style={{
                background: "linear-gradient(135deg, rgba(0,102,255,0.1) 0%, rgba(123,47,255,0.05) 100%)",
                border: "1px solid rgba(0,102,255,0.2)",
              }}
            >
              <p className="text-xl font-semibold text-[#F0F4FF] leading-[1.5] mb-8 italic">
                "We don't just implement AI — we architect the operational
                infrastructure that powers the businesses of tomorrow."
              </p>
              <div className="grid grid-cols-2 gap-4">
                {values.map((v) => (
                  <div
                    key={v.title}
                    className="p-4 rounded-xl"
                    style={{
                      background: "rgba(255,255,255,0.04)",
                      border: "1px solid rgba(255,255,255,0.06)",
                    }}
                  >
                    <div className="text-2xl mb-2">{v.emoji}</div>
                    <h5 className="text-sm font-semibold text-[#F0F4FF] mb-1">{v.title}</h5>
                    <p className="text-xs text-[#556080] leading-[1.5]">{v.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.15 }}
          >
            <div className="section-tag">About AiM</div>
            <h2 className="heading-lg mb-5">
              Your Intelligent<br />Operational Partner
            </h2>
            <p className="subtext mb-7">
              AiM Business Solutions & Consulting is a next-generation AI
              systems company built for companies that are serious about
              operational excellence and intelligent growth.
            </p>
            <p className="subtext mb-7">
              We combine deep expertise in AI engineering, business strategy,
              and systems design to deliver solutions that don't just automate
              tasks — they transform entire business models.
            </p>
            <p className="subtext mb-10">
              Our team operates at the intersection of enterprise consulting and
              cutting-edge AI, delivering the speed of a startup with the
              discipline of a global firm.
            </p>
            <div className="flex gap-4 flex-wrap">
              <Link href="/#consulting" className="btn-primary">
                Our Approach
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link href="/#contact" className="btn-secondary">
                Work With Us
              </Link>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
