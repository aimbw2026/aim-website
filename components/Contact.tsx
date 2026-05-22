"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Send } from "lucide-react";

export default function Contact() {
  const [form, setForm] = useState({
    firstName: "", lastName: "", email: "", company: "", message: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("sending");
    try {
      const res = await fetch("https://formspree.io/f/mwvzodkn", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(form),
      });
      if (res.ok) {
        setStatus("sent");
        setForm({ firstName: "", lastName: "", email: "", company: "", message: "" });
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  };

  const inputStyle = {
    width: "100%",
    padding: "14px 18px",
    background: "rgba(255,255,255,0.04)",
    border: "1px solid rgba(255,255,255,0.08)",
    borderRadius: "8px",
    color: "#F0F4FF",
    fontSize: "15px",
    fontFamily: "'Space Grotesk', sans-serif",
    outline: "none",
    transition: "all 0.3s",
  };

  return (
    <section id="contact" className="py-32 relative" style={{ zIndex: 2 }}>
      <div className="max-w-[1280px] mx-auto px-6">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-6"
        >
          <div className="section-tag justify-center">Direct Contact</div>
          <h2 className="heading-lg mb-5">Let&apos;s Connect</h2>
          <p className="subtext mx-auto" style={{ maxWidth: 540 }}>
            Whether you&apos;re ready to launch a full AI transformation or just
            exploring possibilities, our team is ready to help you build
            something extraordinary.
          </p>
        </motion.div>

        {/* Centered form card */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.15, duration: 0.8 }}
          className="max-w-[680px] mx-auto mt-14 p-12 rounded-3xl"
          style={{
            background: "rgba(255,255,255,0.04)",
            border: "1px solid rgba(255,255,255,0.08)",
            backdropFilter: "blur(20px)",
          }}
        >
          <h3 className="text-2xl font-bold text-[#F0F4FF] mb-2">Send a Message</h3>
          <p className="text-[14px] text-[#556080] mb-8">
            We respond to all inquiries within 24 hours.
          </p>

          <form onSubmit={handleSubmit}>
            <div className="grid grid-cols-2 gap-4 mb-5">
              <div>
                <label className="block text-[13px] font-semibold text-[#8899BB] mb-2 tracking-[0.5px]">
                  First Name
                </label>
                <input
                  type="text"
                  name="firstName"
                  placeholder="John"
                  value={form.firstName}
                  onChange={handleChange}
                  style={inputStyle}
                  required
                />
              </div>
              <div>
                <label className="block text-[13px] font-semibold text-[#8899BB] mb-2 tracking-[0.5px]">
                  Last Name
                </label>
                <input
                  type="text"
                  name="lastName"
                  placeholder="Smith"
                  value={form.lastName}
                  onChange={handleChange}
                  style={inputStyle}
                  required
                />
              </div>
            </div>

            <div className="mb-5">
              <label className="block text-[13px] font-semibold text-[#8899BB] mb-2 tracking-[0.5px]">
                Business Email
              </label>
              <input
                type="email"
                name="email"
                placeholder="john@company.com"
                value={form.email}
                onChange={handleChange}
                style={inputStyle}
                required
              />
            </div>

            <div className="mb-5">
              <label className="block text-[13px] font-semibold text-[#8899BB] mb-2 tracking-[0.5px]">
                Company Name
              </label>
              <input
                type="text"
                name="company"
                placeholder="Acme Corporation"
                value={form.company}
                onChange={handleChange}
                style={inputStyle}
                required
              />
            </div>

            <div className="mb-7">
              <label className="block text-[13px] font-semibold text-[#8899BB] mb-2 tracking-[0.5px]">
                How Can We Help?
              </label>
              <textarea
                name="message"
                rows={5}
                placeholder="Tell us about your business goals and the AI solutions you're looking for..."
                value={form.message}
                onChange={handleChange}
                style={{ ...inputStyle, resize: "none" }}
                required
              />
            </div>

            <button
              type="submit"
              disabled={status === "sending" || status === "sent"}
              className="btn-primary w-full justify-center !text-base !py-4"
              style={{ opacity: status === "sending" ? 0.7 : 1 }}
            >
              {status === "sending" ? "Sending…" : status === "sent" ? "✓ Message Sent!" : "Send Message"}
              {status === "idle" && <Send className="w-4 h-4" />}
            </button>

            {status === "sent" && (
              <p className="text-center text-[#00E5FF] text-sm mt-4">
                Thanks! We&apos;ll be in touch within 24 hours.
              </p>
            )}
            {status === "error" && (
              <p className="text-center text-red-400 text-sm mt-4">
                Something went wrong. Please try again or email us directly.
              </p>
            )}
          </form>
        </motion.div>

      </div>
    </section>
  );
}
