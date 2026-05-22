import Link from "next/link";
import type { Metadata } from "next";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Privacy Policy | AiM Business Solutions & Consulting",
  description: "Privacy Policy for AiM Business Solutions & Consulting.",
};

export default function PrivacyPage() {
  return (
    <>
      <div className="min-h-screen relative" style={{ zIndex: 2 }}>
        <div className="max-w-[860px] mx-auto px-6 py-32">
          {/* Header */}
          <div className="mb-12">
            <Link
              href="/"
              className="text-[13px] text-[#556080] hover:text-cyan-aim transition-colors duration-200 no-underline inline-flex items-center gap-2 mb-8"
            >
              ← Back to Home
            </Link>
            <div className="text-[11px] text-cyan-aim tracking-[2px] uppercase mb-4">Legal</div>
            <h1 className="text-4xl font-black text-[#F0F4FF] mb-3">Privacy Policy</h1>
            <p className="text-[14px] text-[#556080]">Effective Date: May 22, 2026</p>
          </div>

          {/* Content */}
          <div className="flex flex-col gap-10 text-[15px] text-[#8899BB] leading-[1.9]">

            <section>
              <h2 className="text-[18px] font-bold text-[#F0F4FF] mb-3">1. Introduction</h2>
              <p>
                AiM Business Solutions & Consulting ("Company," "we," "us," or "our") is committed to protecting your privacy. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you visit <strong className="text-[#F0F4FF]">aimbizsolutions.com</strong> or engage with our services or communications.
              </p>
            </section>

            <section>
              <h2 className="text-[18px] font-bold text-[#F0F4FF] mb-3">2. Information We Collect</h2>
              <p className="mb-4">We may collect the following types of information:</p>
              <ul className="list-none flex flex-col gap-3">
                {[
                  { label: "Personal Identifiers", desc: "Name, email address, phone number, and company name when submitted through our contact form or chat widget." },
                  { label: "Usage Data", desc: "IP address, browser type, pages visited, time spent on pages, and other diagnostic data collected automatically when you use the Site." },
                  { label: "Communications", desc: "Records of your correspondence with us, including form submissions, chat messages, and email exchanges." },
                  { label: "SMS Opt-In Data", desc: "Your phone number and consent status when you opt in to receive text messages from us." },
                ].map((item) => (
                  <li key={item.label} className="flex items-start gap-3">
                    <span className="mt-2 w-1.5 h-1.5 rounded-full bg-cyan-aim flex-shrink-0" />
                    <span><strong className="text-[#F0F4FF]">{item.label}:</strong> {item.desc}</span>
                  </li>
                ))}
              </ul>
            </section>

            <section>
              <h2 className="text-[18px] font-bold text-[#F0F4FF] mb-3">3. How We Use Your Information</h2>
              <p className="mb-4">We use the information we collect to:</p>
              <ul className="list-none flex flex-col gap-2">
                {[
                  "Respond to your inquiries and provide requested services.",
                  "Send SMS and email communications you have opted into.",
                  "Improve and personalize your experience on the Site.",
                  "Analyze Site usage and optimize performance.",
                  "Comply with legal obligations and enforce our Terms & Conditions.",
                  "Send administrative information, updates, or promotional content (where permitted).",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <span className="mt-2 w-1.5 h-1.5 rounded-full bg-cyan-aim flex-shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
            </section>

            <section>
              <h2 className="text-[18px] font-bold text-[#F0F4FF] mb-3">4. SMS Communications</h2>
              <p className="mb-4">
                If you provide your phone number and consent to SMS communications, we may send you text messages related to our services. Specifically:
              </p>
              <ul className="list-none flex flex-col gap-2 mb-4">
                {[
                  "SMS opt-in data and consent will not be shared with third parties or affiliates for marketing purposes.",
                  "You may opt out at any time by replying STOP to any message.",
                  "For support, reply HELP or email brandon@aimbizsolutions.com.",
                  "Message and data rates may apply.",
                  "Message frequency varies based on your engagement.",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <span className="mt-2 w-1.5 h-1.5 rounded-full bg-cyan-aim flex-shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
            </section>

            <section>
              <h2 className="text-[18px] font-bold text-[#F0F4FF] mb-3">5. Sharing Your Information</h2>
              <p className="mb-4">
                We do not sell or rent your personal information. We may share your information only in the following limited circumstances:
              </p>
              <ul className="list-none flex flex-col gap-3">
                {[
                  { label: "Service Providers", desc: "Trusted third-party vendors who assist us in operating the Site or delivering services (e.g., CRM platforms, email providers), bound by confidentiality agreements." },
                  { label: "Legal Requirements", desc: "When required by law, court order, or governmental authority." },
                  { label: "Business Transfers", desc: "In connection with a merger, acquisition, or sale of assets, with appropriate confidentiality protections." },
                ].map((item) => (
                  <li key={item.label} className="flex items-start gap-3">
                    <span className="mt-2 w-1.5 h-1.5 rounded-full bg-cyan-aim flex-shrink-0" />
                    <span><strong className="text-[#F0F4FF]">{item.label}:</strong> {item.desc}</span>
                  </li>
                ))}
              </ul>
            </section>

            <section>
              <h2 className="text-[18px] font-bold text-[#F0F4FF] mb-3">6. Cookies & Tracking Technologies</h2>
              <p>
                We may use cookies and similar tracking technologies to enhance your experience on the Site, analyze usage patterns, and remember your preferences. You can control cookie settings through your browser settings. Disabling cookies may affect certain features of the Site.
              </p>
            </section>

            <section>
              <h2 className="text-[18px] font-bold text-[#F0F4FF] mb-3">7. Data Security</h2>
              <p>
                We implement industry-standard security measures to protect your personal information from unauthorized access, disclosure, alteration, or destruction. However, no method of transmission over the internet is 100% secure, and we cannot guarantee absolute security.
              </p>
            </section>

            <section>
              <h2 className="text-[18px] font-bold text-[#F0F4FF] mb-3">8. Your Rights</h2>
              <p className="mb-4">Depending on your location, you may have the right to:</p>
              <ul className="list-none flex flex-col gap-2">
                {[
                  "Access the personal information we hold about you.",
                  "Request correction of inaccurate or incomplete data.",
                  "Request deletion of your personal information.",
                  "Opt out of marketing communications at any time.",
                  "Lodge a complaint with a relevant data protection authority.",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <span className="mt-2 w-1.5 h-1.5 rounded-full bg-cyan-aim flex-shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
              <p className="mt-4">To exercise any of these rights, contact us at <a href="mailto:brandon@aimbizsolutions.com" className="text-[#8899BB] hover:text-cyan-aim transition-colors duration-200">brandon@aimbizsolutions.com</a>.</p>
            </section>

            <section>
              <h2 className="text-[18px] font-bold text-[#F0F4FF] mb-3">9. Children&apos;s Privacy</h2>
              <p>
                Our Site and services are not directed to individuals under the age of 13. We do not knowingly collect personal information from children. If we become aware that we have collected such information, we will take steps to delete it promptly.
              </p>
            </section>

            <section>
              <h2 className="text-[18px] font-bold text-[#F0F4FF] mb-3">10. Changes to This Policy</h2>
              <p>
                We may update this Privacy Policy from time to time. Any changes will be posted on this page with a revised effective date. We encourage you to review this Policy periodically. Continued use of the Site after changes constitutes your acceptance of the updated Policy.
              </p>
            </section>

            <section>
              <h2 className="text-[18px] font-bold text-[#F0F4FF] mb-3">11. Contact Us</h2>
              <p className="mb-4">If you have questions or concerns about this Privacy Policy, please reach out:</p>
              <div
                className="p-6 rounded-2xl flex flex-col gap-2"
                style={{
                  background: "rgba(255,255,255,0.04)",
                  border: "1px solid rgba(255,255,255,0.08)",
                }}
              >
                <p className="text-[#F0F4FF] font-semibold">AiM Business Solutions & Consulting</p>
                <p>539 W. Commerce St. STE 4153, Dallas, TX 75208</p>
                <a href="tel:9724526658" className="hover:text-cyan-aim transition-colors duration-200">972-452-6658</a>
                <a href="mailto:brandon@aimbizsolutions.com" className="hover:text-cyan-aim transition-colors duration-200">brandon@aimbizsolutions.com</a>
              </div>
            </section>

          </div>

          <div className="mt-16 flex gap-6">
            <Link href="/terms" className="text-[13px] text-[#556080] hover:text-cyan-aim transition-colors duration-200 no-underline">
              Terms & Conditions
            </Link>
            <Link href="/" className="text-[13px] text-[#556080] hover:text-cyan-aim transition-colors duration-200 no-underline">
              Back to Home
            </Link>
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
}
