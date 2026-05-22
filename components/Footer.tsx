import Link from "next/link";

const footerLinks = {
  Services: [
    { label: "AI Voice Systems", href: "/#services" },
    { label: "Business Automation", href: "/#services" },
    { label: "AI Consulting", href: "/#consulting" },
    { label: "Lead Generation", href: "/#services" },
    { label: "SOP & Operations", href: "/#services" },
  ],
  Company: [
    { label: "About AiM", href: "/#about" },
    { label: "Our Process", href: "/#consulting" },
    { label: "Digital Products", href: "/#products" },
    { label: "Contact", href: "/#contact" },
    { label: "Careers", href: "/#contact" },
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

          {/* Services & Company link columns */}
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

          {/* Contact Us */}
          <div className="flex flex-col items-start">
            <h5 className="text-[13px] font-bold text-[#F0F4FF] tracking-[1px] uppercase mb-5">
              Contact Us
            </h5>
            <ul className="list-none flex flex-col gap-3">
              <li>
                <a
                  href="mailto:brandon@aimbizsolutions.com"
                  className="text-[14px] text-[#556080] no-underline hover:text-cyan-aim transition-colors duration-200"
                >
                  brandon@aimbizsolutions.com
                </a>
              </li>
              <li>
                <a
                  href="tel:9724526658"
                  className="text-[14px] text-[#556080] no-underline hover:text-cyan-aim transition-colors duration-200"
                >
                  972-452-6658
                </a>
              </li>
              <li>
                <span className="text-[14px] text-[#556080] leading-[1.6]">
                  539 W. Commerce St. STE 4153<br />Dallas, TX 75208
                </span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div
          className="flex flex-wrap justify-between items-center gap-4 pt-8"
          style={{ borderTop: "1px solid rgba(255,255,255,0.05)" }}
        >
          <p className="text-[13px] text-[#556080]">
            © 2026 AiM Business Solutions & Consulting. All rights reserved.
          </p>
          <div className="flex gap-4">
            <Link
              href="/terms"
              className="text-[13px] text-[#556080] no-underline hover:text-cyan-aim transition-colors duration-200"
            >
              Terms & Conditions
            </Link>
            <Link
              href="/privacy"
              className="text-[13px] text-[#556080] no-underline hover:text-cyan-aim transition-colors duration-200"
            >
              Privacy Policy
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
