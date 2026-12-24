import type { Metadata } from "next";
import { STORE_INFO } from "@/lib/storeConfig";

export const metadata: Metadata = {
  title: "Contact & Store Location",
  description: `Visit ${STORE_INFO.name} at ${STORE_INFO.address} for wholesale and retail electronics & home appliances. Open ${STORE_INFO.openingHours.regular} and ${STORE_INFO.openingHours.friday}.`,
  alternates: {
    canonical: "/contact",
  },
};

export default function ContactLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
