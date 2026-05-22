"use client";

import { useEffect, useRef } from "react";
import { motion } from "framer-motion";

const stats = [
  { target: 500, suffix: "+", label: "Workflows Automated" },
  { target: 98, suffix: "%", label: "Client Satisfaction Rate" },
  { target: 247, suffix: "%", label: "Average ROI Delivered" },
  { target: 24, suffix: "/7", label: "AI Systems Online" },
];

function Counter({ target, suffix }: { target: number; suffix: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const triggered = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !triggered.current) {
          triggered.current = true;
          const duration = 2000;
          const step = target / (duration / 16);
          let current = 0;
          const timer = setInterval(() => {
            current += step;
            if (current >= target) {
              current = target;
              clearInterval(timer);
            }
            if (el) el.textContent = Math.floor(current) + suffix;
          }, 16);
        }
      },
      { threshold: 0.5 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [target, suffix]);

  return (
    <div
      ref={ref}
      className="text-5xl font-black font-heading leading-none"
      style={{
        background: "linear-gradient(135deg, #00E5FF 0%, #0066FF 100%)",
        WebkitBackgroundClip: "text",
        WebkitTextFillColor: "transparent",
        backgroundClip: "text",
      }}
    >
      0{suffix}
    </div>
  );
}

export default function StatsStrip() {
  return (
    <div
      className="relative"
      style={{
        zIndex: 2,
        borderTop: "1px solid rgba(255,255,255,0.06)",
        borderBottom: "1px solid rgba(255,255,255,0.06)",
        background: "rgba(255,255,255,0.02)",
        padding: "40px 0",
      }}
    >
      <div className="max-w-[1280px] mx-auto px-6">
        <div className="grid grid-cols-2 md:grid-cols-4">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.6 }}
              className="text-center py-5 px-10"
              style={{
                borderRight: i < stats.length - 1 ? "1px solid rgba(255,255,255,0.06)" : "none",
              }}
            >
              <Counter target={stat.target} suffix={stat.suffix} />
              <div className="text-[13px] text-[#556080] mt-2 tracking-[0.5px]">
                {stat.label}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
