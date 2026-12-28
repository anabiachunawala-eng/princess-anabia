import type { Metadata } from "next";
import Link from "next/link";
import { STORE_INFO } from "@/lib/storeConfig";

export const metadata: Metadata = {
  title: "Terms of Service",
  description: `Terms of Service for ${STORE_INFO.name} (${STORE_INFO.siteUrl}) — terms governing retail and wholesale orders, pricing, availability, delivery, warranty, and use of our website.`,
  alternates: {
    canonical: "/terms",
  },
};

const LAST_UPDATED = "December 28, 2026";

export default function TermsOfServicePage() {
  return (
    <div className="w-full bg-[var(--bg)] min-h-screen">
      <div className="w-full h-[200px] flex flex-col items-center justify-center pt-10 px-4 text-center">
        <h1 className="font-serif text-[32px] md:text-[40px] text-[var(--ink)] mb-4">
          Terms of Service
        </h1>
        <p className="text-[12px] text-[var(--muted)] mb-5">
          Last updated: {LAST_UPDATED}
        </p>
        <div className="w-12 h-[1px] bg-[var(--line)]" />
      </div>

      <div className="max-w-3xl mx-auto px-6 pb-24">
        <section>
          <p className="text-[14px] leading-relaxed text-[var(--muted)]">
            Welcome to {STORE_INFO.name}. By accessing{" "}
            <span className="text-[var(--ink)]">{STORE_INFO.siteUrl}</span> or submitting an order, inquiry, or wholesale quote request, you agree to be bound by these Terms of Service. If you do not agree with these terms, please do not use this website.
          </p>
        </section>

        <div className="w-full h-[1px] bg-[var(--line)] my-10" />

        <section>
          <h2 className="font-serif text-[22px] text-[var(--ink)] mb-4">
            1. About the Store
          </h2>
          <p className="text-[14px] leading-relaxed text-[var(--muted)]">
            This website is operated by {STORE_INFO.name} (GSTIN:{" "}
            <span className="font-mono text-[var(--ink)]">{STORE_INFO.gstin}</span>), a wholesale and retail electronics and home appliances store located at {STORE_INFO.address}.
          </p>
        </section>

        <div className="w-full h-[1px] bg-[var(--line)] my-10" />

        <section>
          <h2 className="font-serif text-[22px] text-[var(--ink)] mb-4">
            2. Products, Pricing &amp; Availability
          </h2>
          <ul className="text-[14px] leading-relaxed text-[var(--muted)] space-y-2">
            <li>• All prices listed on the website are in Indian Rupees (INR) and may be updated at any time without prior notice.</li>
            <li>• Product images, colors, and specifications are provided for representation and may vary slightly depending on manufacturer updates or screen settings.</li>
            <li>• All items are subject to stock availability. For wholesale and bulk quantities, final pricing, GST invoicing, and availability are confirmed directly with our store team.</li>
            <li>• In the event of an obvious pricing or listing error, we reserve the right to cancel or revise the affected order after informing you.</li>
          </ul>
        </section>

        <div className="w-full h-[1px] bg-[var(--line)] my-10" />

        <section>
          <h2 className="font-serif text-[22px] text-[var(--ink)] mb-4">
            3. Orders &amp; Confirmation
          </h2>
          <p className="text-[14px] leading-relaxed text-[var(--muted)]">
            Submitting an order or quote request through our website records your request and does not automatically constitute a binding sale until confirmed by {STORE_INFO.name} via WhatsApp, phone, or email. Please ensure that your name, mobile number, and delivery address are accurate when placing an order.
          </p>
        </section>

        <div className="w-full h-[1px] bg-[var(--line)] my-10" />

        <section>
          <h2 className="font-serif text-[22px] text-[var(--ink)] mb-4">
            4. Delivery, Pickup &amp; Payments
          </h2>
          <ul className="text-[14px] leading-relaxed text-[var(--muted)] space-y-2">
            <li>• Payment methods, applicable delivery charges, and dispatch or showroom pickup schedules are confirmed directly with you during order confirmation.</li>
            <li>• We do not collect card details, bank credentials, or UPI PINs directly on this website.</li>
            <li>• Estimated delivery timelines are indicative and may be affected by courier availability, weather, public holidays, or local restrictions.</li>
          </ul>
        </section>

        <div className="w-full h-[1px] bg-[var(--line)] my-10" />

        <section>
          <h2 className="font-serif text-[22px] text-[var(--ink)] mb-4">
            5. Returns, Replacements &amp; Warranty
          </h2>
          <p className="text-[14px] leading-relaxed text-[var(--muted)]">
            Please inspect products upon delivery or showroom pickup. Eligibility for replacement or service depends on the specific product, condition of the item (including original packaging and invoice), and applicable manufacturer warranty terms. If you receive a damaged or defective item, please contact us promptly via WhatsApp or email with your order details and clear photos/video so we can assist you.
          </p>
        </section>

        <div className="w-full h-[1px] bg-[var(--line)] my-10" />

        <section>
          <h2 className="font-serif text-[22px] text-[var(--ink)] mb-4">
            6. Acceptable Use of the Website
          </h2>
          <p className="text-[14px] leading-relaxed text-[var(--muted)]">
            You agree not to misuse this website, submit false or fraudulent orders/inquiries, attempt unauthorized access to administrative areas or systems, scrape content without permission, or interfere with normal site operation.
          </p>
        </section>

        <div className="w-full h-[1px] bg-[var(--line)] my-10" />

        <section>
          <h2 className="font-serif text-[22px] text-[var(--ink)] mb-4">
            7. Privacy
          </h2>
          <p className="text-[14px] leading-relaxed text-[var(--muted)]">
            Your use of this website is also governed by our{" "}
            <Link
              href="/privacy-policy"
              className="text-[var(--ink)] underline underline-offset-4 hover:text-[var(--accent)] transition-colors"
            >
              Privacy Policy
            </Link>
            , which explains how we collect and handle your information.
          </p>
        </section>

        <div className="w-full h-[1px] bg-[var(--line)] my-10" />

        <section>
          <h2 className="font-serif text-[22px] text-[var(--ink)] mb-4">
            8. Limitation of Liability
          </h2>
          <p className="text-[14px] leading-relaxed text-[var(--muted)]">
            To the fullest extent permitted by applicable law, {STORE_INFO.name} shall not be liable for any indirect, incidental, or consequential damages arising from the use of this website, temporary unavailability, or delays outside our reasonable control.
          </p>
        </section>

        <div className="w-full h-[1px] bg-[var(--line)] my-10" />

        <section>
          <h2 className="font-serif text-[22px] text-[var(--ink)] mb-4">
            9. Governing Law
          </h2>
          <p className="text-[14px] leading-relaxed text-[var(--muted)]">
            These Terms of Service are governed by the laws of India. Any disputes arising in connection with these terms or orders placed with {STORE_INFO.name} shall be subject to the jurisdiction of the competent courts in Thane, Maharashtra.
          </p>
        </section>

        <div className="w-full h-[1px] bg-[var(--line)] my-10" />

        <section>
          <h2 className="font-serif text-[22px] text-[var(--ink)] mb-4">
            10. Changes &amp; Contact
          </h2>
          <p className="text-[14px] leading-relaxed text-[var(--muted)] mb-4">
            We may revise these Terms of Service at any time by updating this page. Continued use of the website after changes are posted constitutes acceptance of the updated terms.
          </p>
          <div className="text-[14px] leading-relaxed text-[var(--muted)] space-y-2">
            <p>
              <strong className="text-[var(--ink)] font-medium">Business Name:</strong> {STORE_INFO.name}
            </p>
            <p>
              <strong className="text-[var(--ink)] font-medium">Address:</strong> {STORE_INFO.address}
            </p>
            <p>
              <strong className="text-[var(--ink)] font-medium">Email:</strong>{" "}
              <a
                href={`mailto:${STORE_INFO.email}`}
                className="text-[var(--ink)] hover:text-[var(--accent)] underline underline-offset-2"
              >
                {STORE_INFO.email}
              </a>
            </p>
            <p>
              <strong className="text-[var(--ink)] font-medium">WhatsApp:</strong>{" "}
              <a
                href={`https://wa.me/${STORE_INFO.whatsapp.replace(/[^0-9]/g, "")}`}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[var(--ink)] hover:text-[var(--accent)] underline underline-offset-2"
              >
                {STORE_INFO.whatsapp}
              </a>
            </p>
            <p>
              <strong className="text-[var(--ink)] font-medium">GSTIN:</strong>{" "}
              <span className="font-mono text-[var(--ink)]">{STORE_INFO.gstin}</span>
            </p>
          </div>
        </section>
      </div>
    </div>
  );
}
