import { BreadcrumbJsonLd } from "@/components/breadcrumb-jsonld";
import { withPageSocialMetadata } from "@/lib/page-metadata";
import type { Metadata } from "next";

export const metadata: Metadata = withPageSocialMetadata({
  title: "Privacyverklaring",
  description:
    "Lees welke persoonsgegevens BonanzaLabs verwerkt, voor welke doelen en hoe je jouw privacyrechten kunt uitoefenen.",
  alternates: {
    canonical: "https://www.bonanza-labs.com/privacy",
  },
});

export default function PrivacyLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <BreadcrumbJsonLd items={[{ name: "Home", path: "/" }, { name: "Privacyverklaring", path: "/privacy" }]} />
      {children}
    </>
  );
}
