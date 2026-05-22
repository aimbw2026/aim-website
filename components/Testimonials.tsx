"use client";

import { motion } from "framer-motion";

const testimonials = [
  {
    stars: 5,
    text: '"AiM transformed our entire sales operation in 60 days. Our AI voice agent now handles 400+ calls per week, and our close rate increased by 38%. The ROI has been extraordinary."',
    initials: "JM",
    name: "Jason Miller",
    title: "CEO, Apex Growth Partners",
  },
  {
    stars: 5,
    text: '"The automation systems AiM built eliminated 30 hours of manual work per week for our team. We reinvested that capacity into growth — and scaled from $2M to $5M ARR in one year."',
    initials: "SK",
    name: "Sarah Kim",
    title: "COO, Streamline Logistics",
  },
  {
    stars: 5,
    text: '"We came to AiM with a complex CRM challenge that had stalled our growth for 18 months. They designed and deployed a complete AI pipeline solution in six weeks. Game-changing."',
    initials: "DR",
    name: "David Rhodes",
    title: "Founder, Rhodes Capital Group",
  },
];

export default function Testimonials() {
  return (
    <section className="py-24 relative" style={{ zIndex: 2 }}>
      <div className="max-w-[1280px] mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <div className="section-tag">Client Results</div>
          <h2 className="heading-md">What Our Clients Say</h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((t, i) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.12, duration: 0.7 }}
              className="p-8 rounded-2xl border border-white/[0.08] bg-white/[0.04] backdrop-blur-xl hover:-translate-y-1 transition-transform duration-300"
            >
              <div className="text-[#FFD700] tracking-[2px] text-sm mb-4">
                {"★".repeat(t.stars)}
              </div>
              <p className="text-[15px] text-[#8899BB] leading-[1.7] mb-6 italic">
                {t.text}
              </p>
              <div className="flex items-center gap-3">
                <div
                  className="w-11 h-11 rounded-full flex items-center justify-center text-[18px] font-bold text-white flex-shrink-0"
                  style={{
                    background: "linear-gradient(135deg, #0066FF, #7B2FFF)",
                  }}
                >
                  {t.initials}
                </div>
                <div>
                  <div className="text-[15px] font-semibold text-[#F0F4FF]">{t.name}</div>
                  <div className="text-[12px] text-[#556080]">{t.title}</div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
