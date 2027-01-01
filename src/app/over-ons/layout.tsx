import { BreadcrumbJsonLd } from "@/components/breadcrumb-jsonld";
import { withPageSocialMetadata } from "@/lib/page-metadata";
import type { Metadata } from "next";

export const metadata: Metadata = withPageSocialMetadata({
  // absolute: de root-template plakt anders "| BonanzaLabs" erachter en dan staat de merknaam er dubbel.
  title: { absolute: "Over Clarence Etnel en BonanzaLabs | AI uit Groningen" },
  description:
    "BonanzaLabs is het bedrijf van Clarence Etnel in Groningen. Hij bouwt AI-agents en automatisering die je team werk uit handen nemen.",
  alternates: {
    canonical: "https://www.bonanza-labs.com/over-ons",
  },
  openGraph: {
    title: "Over Clarence Etnel en BonanzaLabs | AI uit Groningen",
    description:
      "BonanzaLabs is het bedrijf van Clarence Etnel in Groningen. Hij bouwt AI-agents en automatisering die je team werk uit handen nemen.",
    url: "https://www.bonanza-labs.com/over-ons",
    siteName: "BonanzaLabs",
    type: "website",
  },
});

export default function OverOnsLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <BreadcrumbJsonLd items={[{ name: "Home", path: "/" }, { name: "Over ons", path: "/over-ons" }]} />
      {children}
    </>
  );
}