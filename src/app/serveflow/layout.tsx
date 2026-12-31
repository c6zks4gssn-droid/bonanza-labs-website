import { BreadcrumbJsonLd } from "@/components/breadcrumb-jsonld";
import { withPageSocialMetadata } from "@/lib/page-metadata";
import type { Metadata } from "next";
import { PRICES, formatEuro } from "@/lib/pricing";

export const metadata: Metadata = withPageSocialMetadata({
  title: "ServeFlow 14-dagen pilot voor horeca",
  description:
    `Test één reserveringsflow voor één horecalocatie, 14 dagen voor ${formatEuro(PRICES.serveflowPilot)} ex. btw. Geen automatische verlenging.`,
  alternates: {
    canonical: "https://www.bonanza-labs.com/serveflow",
  },
  openGraph: {
    title: "ServeFlow 14-dagen pilot voor horeca | BonanzaLabs",
    description:
      "Eén locatie, één reserveringsflow en 14 dagen meten. De pilot wordt niet automatisch verlengd.",
    url: "https://www.bonanza-labs.com/serveflow",
    siteName: "BonanzaLabs",
    type: "website",
  },
});

export default function ServeFlowLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <BreadcrumbJsonLd items={[{ name: "Home", path: "/" }, { name: "ServeFlow", path: "/serveflow" }]} />
      {children}
    </>
  );
}
