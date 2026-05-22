"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import Link from "next/link";

export default function CTABanner() {
  return (
    <section className="py-20 relative" style={{ zIndex: 2 }}>
      <div className="max-w-[1280px] mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="relative rounded-[28px] overflow-hidden px-16 py-20 text-center"
          style={{
            background:
              "linear-gradient(135deg, rgba(0,102,255,0.15) 0%, rgba(123,47,255,0.1) 50%, rgba(0,229,255,0.05) 100%)",
            border: "1px solid rgba(0,102,255,0.25)",
            backdropFilter: "blur(40px)",
          }}
        >
          {/* Grid overlay */}
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              backgroundImage:
                "linear-gradient(rgba(0,102,255,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(0,102,255,0.06) 1px, transparent 1px)",
              backgroundSize: "40px 40px",
            }}
          />

          <div className="relative z-10">
            <div className="section-tag justify-center mb-7">Limited Availability</div>
            <h2
              className="font-heading font-black leading-[1.15] mb-5"
              style={{ fontSize: "clamp(32px, 5vw, 56px)" }}
            >
              Ready to Build Your{" "}
              <span
                className="block"
                style={{
                  background:
                    "linear-gradient(90deg, #00E5FF, #0066FF, #7B2FFF)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                }}
              >
                AI-Powered Business?
              </span>
            </h2>
            <p className="text-[18px] text-[#8899BB] mb-10 max-w-lg mx-auto">
              We accept a limited number of new consulting clients each quarter.
              Book your strategy consultation to secure your place.
            </p>
            <div className="flex justify-center gap-4 flex-wrap">
              <Link href="/#contact" className="btn-primary !text-base !px-12 !py-5">
                Book a Strategy Consultation
                <ArrowRight className="w-5 h-5" />
              </Link>
              <Link href="/#products" className="btn-secondary !text-base !px-9 !py-5">
                Explore Products
              </Link>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
