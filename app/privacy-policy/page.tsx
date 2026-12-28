import type { Metadata } from "next";
import Link from "next/link";
import { STORE_INFO } from "@/lib/storeConfig";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: `Privacy Policy for ${STORE_INFO.name} (${STORE_INFO.siteUrl}) — how we collect, use, store, and protect customer information for retail and wholesale orders.`,
  alternates: {
    canonical: "/privacy-policy",
  },
};

const LAST_UPDATED = "December 28, 2026";

export default function PrivacyPolicyPage() {
  return (
    <div className="w-full bg-[var(--bg)] min-h-screen">
      <div className="w-full h-[200px] flex flex-col items-center justify-center pt-10 px-4 text-center">
        <h1 className="font-serif text-[32px] md:text-[40px] text-[var(--ink)] mb-4">
          Privacy Policy
        </h1>
        <p className="text-[12px] text-[var(--muted)] mb-5">
          Last updated: {LAST_UPDATED}
        </p>
        <div className="w-12 h-[1px] bg-[var(--line)]" />
      </div>

      <div className="max-w-3xl mx-auto px-6 pb-24">
        <section>
          <p className="text-[14px] leading-relaxed text-[var(--muted)]">
            {STORE_INFO.name} (&ldquo;we&rdquo;, &ldquo;our&rdquo;, or &ldquo;us&rdquo;) respects your privacy and is committed to protecting the personal information you share when visiting{" "}
            <span className="text-[var(--ink)]">{STORE_INFO.siteUrl}</span>, browsing our catalog, submitting an inquiry or wholesale quote request, or placing an order.
          </p>
        </section>

        <div className="w-full h-[1px] bg-[var(--line)] my-10" />

        <section>
          <h2 className="font-serif text-[22px] text-[var(--ink)] mb-4">
            1. Information We Collect
          </h2>
          <p className="text-[14px] leading-relaxed text-[var(--muted)] mb-3">
            We only collect information you voluntarily submit through our forms or that is technically required to operate and protect the website:
          </p>
          <ul className="text-[14px] leading-relaxed text-[var(--muted)] space-y-2">
            <li>• <strong className="text-[var(--ink)] font-medium">Orders:</strong> Name, mobile number, email address (optional), delivery address, city/state, company name (optional), order notes, and items ordered.</li>
            <li>• <strong className="text-[var(--ink)] font-medium">Contact Inquiries:</strong> Name, email address, subject, and message.</li>
            <li>• <strong className="text-[var(--ink)] font-medium">Wholesale Quote Requests:</strong> Name, email address, mobile number, company name (optional), requirements message, and requested items.</li>
            <li>• <strong className="text-[var(--ink)] font-medium">Technical &amp; Security Data:</strong> IP address used temporarily for rate limiting and spam/abuse prevention on our API endpoints.</li>
          </ul>
          <p className="text-[14px] leading-relaxed text-[var(--muted)] mt-3">
            We do <strong className="text-[var(--ink)] font-medium">not</strong> collect or store debit/credit card numbers, bank account credentials, CVV codes, or UPI PINs on this website.
          </p>
        </section>

        <div className="w-full h-[1px] bg-[var(--line)] my-10" />

        <section>
          <h2 className="font-serif text-[22px] text-[var(--ink)] mb-4">
            2. How We Use Your Information
          </h2>
          <ul className="text-[14px] leading-relaxed text-[var(--muted)] space-y-2">
            <li>• Process, confirm, and fulfill your retail and wholesale orders.</li>
            <li>• Respond to customer inquiries, product availability questions, and bulk quote requests.</li>
            <li>• Send order and inquiry notifications to our store team.</li>
            <li>• Maintain GST billing and business accounting records where required by law.</li>
            <li>• Protect the website from automated spam, misuse, and unauthorized access.</li>
          </ul>
          <p className="text-[14px] leading-relaxed text-[var(--muted)] mt-3">
            We do not sell, rent, or trade your personal information to third parties.
          </p>
        </section>

        <div className="w-full h-[1px] bg-[var(--line)] my-10" />

        <section>
          <h2 className="font-serif text-[22px] text-[var(--ink)] mb-4">
            3. Cookies &amp; Browser Storage
          </h2>
          <ul className="text-[14px] leading-relaxed text-[var(--muted)] space-y-2">
            <li>• <strong className="text-[var(--ink)] font-medium">Shopping Cart Storage:</strong> Your browser&apos;s <code className="text-[var(--ink)]">localStorage</code> saves your cart items locally on your device so they stay available when you return to the site.</li>
            <li>• <strong className="text-[var(--ink)] font-medium">Admin Session Cookie:</strong> An essential session cookie is used strictly for authorized store administrators logging into the admin panel.</li>
            <li>• We do not run third-party advertising pixels or cross-site tracking cookies on this website.</li>
          </ul>
        </section>

        <div className="w-full h-[1px] bg-[var(--line)] my-10" />

        <section>
          <h2 className="font-serif text-[22px] text-[var(--ink)] mb-4">
            4. Third-Party Services
          </h2>
          <p className="text-[14px] leading-relaxed text-[var(--muted)] mb-3">
            To run our storefront reliably, we rely on trusted infrastructure providers that process data only as needed to deliver their service:
          </p>
          <ul className="text-[14px] leading-relaxed text-[var(--muted)] space-y-2">
            <li>• <strong className="text-[var(--ink)] font-medium">Netlify:</strong> Website hosting, serverless functions, and HTTPS delivery.</li>
            <li>• <strong className="text-[var(--ink)] font-medium">Supabase:</strong> Encrypted database storage for products, orders, inquiries, and quote requests.</li>
            <li>• <strong className="text-[var(--ink)] font-medium">Cloudinary:</strong> Hosting and delivery of product images.</li>
            <li>• <strong className="text-[var(--ink)] font-medium">Resend:</strong> Delivering order, inquiry, and quote notification emails.</li>
            <li>• <strong className="text-[var(--ink)] font-medium">Upstash Redis:</strong> Temporary IP-based rate limiting to prevent spam.</li>
            <li>• <strong className="text-[var(--ink)] font-medium">Google Maps:</strong> Embedded showroom map on our Contact page and footer.</li>
            <li>• <strong className="text-[var(--ink)] font-medium">WhatsApp &amp; Instagram:</strong> External links you may choose to open to message or follow us, governed by Meta&apos;s respective privacy policies.</li>
          </ul>
        </section>

        <div className="w-full h-[1px] bg-[var(--line)] my-10" />

        <section>
          <h2 className="font-serif text-[22px] text-[var(--ink)] mb-4">
            5. Data Security &amp; Retention
          </h2>
          <p className="text-[14px] leading-relaxed text-[var(--muted)]">
            All traffic between your browser and {STORE_INFO.name} is encrypted over HTTPS (TLS). Customer orders, inquiries, and quote records are restricted to authorized store administrators using server-side access controls and database row-level security. We retain information only as long as necessary to fulfill your requests, provide support, or satisfy legal and tax record requirements.
          </p>
        </section>

        <div className="w-full h-[1px] bg-[var(--line)] my-10" />

        <section>
          <h2 className="font-serif text-[22px] text-[var(--ink)] mb-4">
            6. Your Rights &amp; Requests
          </h2>
          <p className="text-[14px] leading-relaxed text-[var(--muted)]">
            You may request access to, correction of, or deletion of personal information you have submitted to us (subject to applicable legal and tax recordkeeping requirements) by contacting us using the details below or through our{" "}
            <Link href="/contact" className="text-[var(--ink)] underline underline-offset-4 hover:text-[var(--accent)] transition-colors">
              Contact page
            </Link>
            .
          </p>
        </section>

        <div className="w-full h-[1px] bg-[var(--line)] my-10" />

        <section>
          <h2 className="font-serif text-[22px] text-[var(--ink)] mb-4">
            7. Changes to This Policy
          </h2>
          <p className="text-[14px] leading-relaxed text-[var(--muted)]">
            We may update this Privacy Policy from time to time to reflect changes in our store practices or legal requirements. Any updates will be posted on this page with an updated &ldquo;Last updated&rdquo; date.
          </p>
        </section>

        <div className="w-full h-[1px] bg-[var(--line)] my-10" />

        <section>
          <h2 className="font-serif text-[22px] text-[var(--ink)] mb-4">
            8. Contact Us
          </h2>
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
