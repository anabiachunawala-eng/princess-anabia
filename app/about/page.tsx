import type { Metadata } from "next";
import { STORE_INFO } from "@/lib/storeConfig";

export const metadata: Metadata = {
  title: "About Us",
  description: `About ${STORE_INFO.name} — wholesale and retail electronics & home appliances store at ${STORE_INFO.address}. Mixer grinders, fans, gas stoves, hair dryers, irons, and kitchen essentials.`,
  alternates: {
    canonical: "/about",
  },
};

export default function AboutPage() {
  return (
    <div className="w-full bg-[var(--bg)] min-h-screen">
      <div className="w-full h-[200px] flex flex-col items-center justify-center pt-10 px-4 text-center">
        <h1 className="font-serif text-[32px] md:text-[40px] text-[var(--ink)] mb-6">
          About {STORE_INFO.name}
        </h1>
        <div className="w-12 h-[1px] bg-[var(--line)]" />
      </div>

      <div className="max-w-3xl mx-auto px-6 pb-24">
        <section>
          <h2 className="font-serif text-[24px] text-[var(--ink)] mb-6">
            Wholesale &amp; Retail Electronics Store
          </h2>
          <p className="text-[14px] leading-relaxed text-[var(--muted)] whitespace-pre-wrap">
            {STORE_INFO.name} is a trusted wholesale and retail destination for electronics and everyday home appliances in Mumbra, Thane. We serve households, newlyweds, retailers, and bulk buyers across Maharashtra and India with dependable products and straightforward pricing.
          </p>
        </section>

        <div className="w-full h-[1px] bg-[var(--line)] my-12" />

        <section>
          <h2 className="font-serif text-[24px] text-[var(--ink)] mb-6">
            What We Stock
          </h2>
          <ul className="text-[14px] leading-relaxed text-[var(--muted)] space-y-2">
            <li>• Kitchen Appliances: Mixer grinders, juicers, blenders, hand beaters, electric kettles, toasters, sandwich makers, and induction cooktops</li>
            <li>• Cooking &amp; Heating: 2-burner, 3-burner, and glass-top gas stoves, rice cookers, and water heaters</li>
            <li>• Cooling &amp; Air: Ceiling fans, pedestal fans, table fans, wall fans, and exhaust fans</li>
            <li>• Personal Care &amp; Grooming: Hair dryers, hair straighteners, beard trimmers, and grooming kits</li>
            <li>• Home &amp; Utility Electronics: Dry irons, steam irons, extension boards, torches, and everyday household electricals</li>
          </ul>
        </section>

        <div className="w-full h-[1px] bg-[var(--line)] my-12" />

        <section>
          <h2 className="font-serif text-[24px] text-[var(--ink)] mb-6">
            Visit Our Showroom
          </h2>
          <div className="text-[14px] leading-relaxed text-[var(--muted)] space-y-2">
            <p>
              <strong className="text-[var(--ink)] font-medium">Address:</strong> {STORE_INFO.address}
            </p>
            <p>
              <strong className="text-[var(--ink)] font-medium">Store Hours:</strong> {STORE_INFO.openingHours.regular} · {STORE_INFO.openingHours.friday}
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
