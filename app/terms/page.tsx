import Link from "next/link";
import type { Metadata } from "next";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Terms & Conditions | AiM Business Solutions & Consulting",
  description: "Terms and Conditions for AiM Business Solutions & Consulting.",
};

export default function TermsPage() {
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
            <h1 className="text-4xl font-black text-[#F0F4FF] mb-3">Terms & Conditions</h1>
            <p className="text-[14px] text-[#556080]">Effective Date: May 22, 2026</p>
          </div>

          {/* Content */}
          <div className="flex flex-col gap-10 text-[15px] text-[#8899BB] leading-[1.9]">

            <section>
              <h2 className="text-[18px] font-bold text-[#F0F4FF] mb-3">1. Agreement to Terms</h2>
              <p>
                By accessing or using the website at <strong className="text-[#F0F4FF]">aimbizsolutions.com</strong> ("Site") or any services provided by AiM Business Solutions & Consulting ("Company," "we," "us," or "our"), you agree to be bound by these Terms & Conditions. If you do not agree, please do not use the Site or our services.
              </p>
            </section>

            <section>
              <h2 className="text-[18px] font-bold text-[#F0F4FF] mb-3">2. Services</h2>
              <p>
                AiM Business Solutions & Consulting provides AI-powered business systems, automation, consulting, and related digital services. All service engagements are subject to separate written agreements. Information on this Site is for general informational purposes only and does not constitute a binding offer.
              </p>
            </section>

            <section>
              <h2 className="text-[18px] font-bold text-[#F0F4FF] mb-3">3. SMS Communications & A2P Consent</h2>
              <p className="mb-4">
                By submitting a contact form, engaging with our chat widget, or otherwise providing your phone number, you expressly consent to receive SMS/text messages from AiM Business Solutions & Consulting. These messages may include appointment reminders, service updates, promotional content, and responses to your inquiries.
              </p>
              <ul className="list-none flex flex-col gap-2 mb-4">
                {[
                  "Message and data rates may apply.",
                  "Message frequency will vary based on your interactions with us.",
                  "To opt out at any time, reply STOP to any SMS message.",
                  "For help, reply HELP or contact brandon@aimbizsolutions.com.",
                  "Carriers are not liable for delayed or undelivered messages.",
                  "Consent to receive SMS is not a condition of purchase.",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <span className="mt-2 w-1.5 h-1.5 rounded-full bg-cyan-aim flex-shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
              <p>
                We do not sell, rent, or share your phone number or SMS opt-in data with third parties for marketing purposes.
              </p>
            </section>

            <section>
              <h2 className="text-[18px] font-bold text-[#F0F4FF] mb-3">4. Intellectual Property</h2>
              <p>
                All content on this Site — including text, graphics, logos, designs, and software — is the exclusive property of AiM Business Solutions & Consulting and is protected by applicable intellectual property laws. You may not reproduce, distribute, or create derivative works without our express written permission.
              </p>
            </section>

            <section>
              <h2 className="text-[18px] font-bold text-[#F0F4FF] mb-3">5. User Conduct</h2>
              <p className="mb-3">You agree not to:</p>
              <ul className="list-none flex flex-col gap-2">
                {[
                  "Use the Site for any unlawful purpose or in violation of any regulations.",
                  "Attempt to gain unauthorized access to any part of the Site or its systems.",
                  "Transmit any harmful, offensive, or disruptive content.",
                  "Impersonate any person or entity or misrepresent your affiliation.",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <span className="mt-2 w-1.5 h-1.5 rounded-full bg-cyan-aim flex-shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
            </section>

            <section>
              <h2 className="text-[18px] font-bold text-[#F0F4FF] mb-3">6. Disclaimers</h2>
              <p>
                The Site and its content are provided on an "as is" and "as available" basis without warranties of any kind, either express or implied. We do not warrant that the Site will be uninterrupted, error-free, or free of viruses or other harmful components. Results described or implied on this Site are not guaranteed and may vary.
              </p>
            </section>

            <section>
              <h2 className="text-[18px] font-bold text-[#F0F4FF] mb-3">7. Limitation of Liability</h2>
              <p>
                To the fullest extent permitted by law, AiM Business Solutions & Consulting shall not be liable for any indirect, incidental, special, consequential, or punitive damages arising from your use of the Site or our services, even if we have been advised of the possibility of such damages. Our total liability shall not exceed the amount paid by you for services in the three (3) months preceding the claim.
              </p>
            </section>

            <section>
              <h2 className="text-[18px] font-bold text-[#F0F4FF] mb-3">8. Third-Party Links</h2>
              <p>
                The Site may contain links to third-party websites. We are not responsible for the content, privacy practices, or terms of those sites. Accessing third-party links is at your own risk.
              </p>
            </section>

            <section>
              <h2 className="text-[18px] font-bold text-[#F0F4FF] mb-3">9. Governing Law</h2>
              <p>
                These Terms shall be governed by and construed in accordance with the laws of the State of Texas, without regard to its conflict of law provisions. Any disputes shall be resolved in the appropriate courts located in Dallas County, Texas.
              </p>
            </section>

            <section>
              <h2 className="text-[18px] font-bold text-[#F0F4FF] mb-3">10. Changes to These Terms</h2>
              <p>
                We reserve the right to update these Terms at any time. Changes will be posted on this page with an updated effective date. Continued use of the Site after changes constitutes your acceptance of the revised Terms.
              </p>
            </section>

            <section>
              <h2 className="text-[18px] font-bold text-[#F0F4FF] mb-3">11. Contact</h2>
              <p className="mb-2">If you have questions about these Terms, please contact us:</p>
              <div
                className="p-6 rounded-2xl mt-4 flex flex-col gap-2"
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
        </div>
      </div>
      <Footer />
    </>
  );
}
