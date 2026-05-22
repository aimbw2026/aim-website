import Link from "next/link";

const footerLinks = {
  Services: [
    { label: "AI Voice Systems", href: "/#services" },
    { label: "Business Automation", href: "/#services" },
    { label: "AI Consulting", href: "/#consulting" },
    { label: "Lead Generation", href: "/#services" },
    { label: "E-Commerce AI", href: "/#services" },
  ],
  Company: [
    { label: "About AiM", href: "/#about" },
    { label: "Our Process", href: "/#consulting" },
    { label: "Digital Products", href: "/#products" },
    { label: "Contact", href: "/#contact" },
    { label: "Careers", href: "/#contact" },
  ],
  Resources: [
    { label: "AI Toolkits", href: "/#products" },
    { label: "Prompt Packs", href: "/#products" },
    { label: "SOP Templates", href: "/#products" },
    { label: "Blog / Insights", href: "/#contact" },
    { label: "Case Studies", href: "/#contact" },
  ],
};

export default function Footer() {
  return (
    <footer
      className="relative pt-16 pb-10"
      style={{
        zIndex: 2,
        borderTop: "1px solid rgba(255,255,255,0.06)",
      }}
    >
      <div className="max-w-[1280px] mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16 mb-16">
          {/* Brand */}
          <div>
            <Link href="/" className="flex items-center gap-3 no-underline mb-4">
              <div className="flex items-center font-heading font-black text-[32px] tracking-[-1px]">
                <span className="text-blue">A</span>
                <span className="relative text-blue">
                  <span
                    className="absolute -top-0.5 left-1/2 -translate-x-1/2 w-[7px] h-[7px] rounded-full bg-orange-aim"
                    style={{
                      boxShadow: "0 0 12px #FF6B1A, 0 0 24px rgba(255,107,26,0.5)",
                    }}
                  />
                  i
                </span>
                <span className="text-[#B0BDD0]">M</span>
              </div>
            </Link>
            <p className="text-[14px] text-[#556080] leading-[1.7] max-w-[280px]">
              AI-powered business systems, automation, and digital growth solutions
              for modern companies ready to operate at the frontier of intelligent
              business.
            </p>
          </div>

          {/* Link columns */}
          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title}>
              <h5 className="text-[13px] font-bold text-[#F0F4FF] tracking-[1px] uppercase mb-5">
                {title}
              </h5>
              <ul className="list-none flex flex-col gap-2.5">
                {links.map((l) => (
                  <li key={l.label}>
                    <Link
                      href={l.href}
                      className="text-[14px] text-[#556080] no-underline hover:text-cyan-aim hover:translate-x-1 transition-all duration-200 inline-block"
                    >
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div
          className="flex flex-wrap justify-between items-center gap-4 pt-8"
          style={{ borderTop: "1px solid rgba(255,255,255,0.05)" }}
        >
          <p className="text-[13px] text-[#556080]">
            © 2025 AiM Business Solutions & Consulting. All rights reserved.
          </p>
          <div className="flex gap-3">
            {["in", "𝕏", "▶", "◈"].map((icon, i) => (
              <a
                key={i}
                href="#"
                className="w-10 h-10 rounded-xl flex items-center justify-center text-[16px] text-[#556080] hover:text-blue hover:bg-blue/20 hover:-translate-y-0.5 transition-all duration-300"
                style={{
                  background: "rgba(255,255,255,0.05)",
                  border: "1px solid rgba(255,255,255,0.08)",
                  textDecoration: "none",
                }}
              >
                {icon}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
