"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, X, Menu } from "lucide-react";
import Link from "next/link";

const navLinks = [
  { label: "Services", href: "/#services" },
  { label: "AI Solutions", href: "/#ai-solutions" },
  { label: "About", href: "/#about" },
  { label: "Products", href: "/#products" },
  { label: "Consulting", href: "/#consulting" },
  { label: "Contact", href: "/#contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", handler);
    return () => window.removeEventListener("scroll", handler);
  }, []);

  return (
    <>
      <motion.nav
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: [0.23, 1, 0.32, 1] }}
        className={`fixed top-0 left-0 right-0 z-[1000] px-6 transition-all duration-300 ${
          scrolled
            ? "bg-navy/85 backdrop-blur-[30px] border-b border-white/[0.06]"
            : ""
        }`}
      >
        <div className="max-w-[1280px] mx-auto flex items-center justify-between h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3 no-underline">
            <div className="flex items-center font-heading font-black text-[32px] tracking-[-1px]">
              <span className="text-blue">A</span>
              <span className="relative text-blue">
                <span
                  className="absolute -top-0.5 left-1/2 -translate-x-1/2 w-[7px] h-[7px] rounded-full bg-orange-aim animate-glow-dot"
                  style={{
                    boxShadow: "0 0 12px #FF6B1A, 0 0 24px rgba(255,107,26,0.5)",
                  }}
                />
                i
              </span>
              <span className="text-[#B0BDD0]">M</span>
            </div>
            <div className="flex flex-col leading-none">
              <span className="text-[13px] font-bold text-[#F0F4FF] tracking-wide">
                Business Solutions
              </span>
              <span className="text-[9px] font-medium text-[#556080] tracking-[2px] uppercase">
                & Consulting
              </span>
            </div>
          </Link>

          {/* Desktop nav links */}
          <ul className="hidden md:flex items-center gap-2 list-none">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="text-[#8899BB] no-underline text-sm font-medium px-3.5 py-2 rounded-lg hover:text-[#F0F4FF] hover:bg-white/[0.05] transition-all duration-200"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>

          {/* Desktop CTAs */}
          <div className="hidden md:flex items-center gap-3">
            <Link href="/#ai-solutions" className="btn-secondary !py-2.5 !px-5 !text-sm">
              Explore AI
            </Link>
            <Link href="/#contact" className="btn-primary !py-2.5 !px-5 !text-sm">
              Book a Call
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          {/* Mobile toggle */}
          <button
            className="md:hidden p-2 bg-transparent border-none text-[#F0F4FF] cursor-pointer"
            onClick={() => setMenuOpen(true)}
            aria-label="Open menu"
          >
            <Menu className="w-6 h-6" />
          </button>
        </div>
      </motion.nav>

      {/* Mobile menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-[999] bg-navy/98 backdrop-blur-[40px] flex flex-col items-center justify-center gap-6"
          >
            <button
              onClick={() => setMenuOpen(false)}
              className="absolute top-6 right-6 bg-transparent border-none text-[#8899BB] cursor-pointer hover:text-[#F0F4FF] transition-colors"
              aria-label="Close menu"
            >
              <X className="w-8 h-8" />
            </button>
            {navLinks.map((link, i) => (
              <motion.div
                key={link.href}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.07 }}
              >
                <Link
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  className="text-[#F0F4FF] no-underline text-3xl font-bold hover:text-cyan-aim transition-colors"
                >
                  {link.label}
                </Link>
              </motion.div>
            ))}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: navLinks.length * 0.07 }}
            >
              <Link
                href="/#contact"
                onClick={() => setMenuOpen(false)}
                className="btn-primary mt-4 !text-base !px-10 !py-4"
              >
                Book Consultation
                <ArrowRight className="w-5 h-5" />
              </Link>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
