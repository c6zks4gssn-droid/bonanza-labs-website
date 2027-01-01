import { BreadcrumbJsonLd } from "@/components/breadcrumb-jsonld";
import { withPageSocialMetadata } from "@/lib/page-metadata";
import type { Metadata } from "next";

export const metadata: Metadata = withPageSocialMetadata({
  title: "AI-afdeling als dienst — Head of AI inhuren",
  description:
    "Wij nemen de AI-agenda van je bedrijf over: strategie, bouw en beheer van AI-agents en automatisering. Eén aanspreekpunt, vaste maandprijs.",
  alternates: {
    canonical: "https://www.bonanza-labs.com/ai-afdeling",
  },
  openGraph: {
    title: "AI-afdeling als dienst — Head of AI inhuren",
    description:
      "Strategie, bouw en beheer van AI in één doorlopend traject.",
    url: "https://www.bonanza-labs.com/ai-afdeling",
    type: "website",
  },
});

export default function AiAfdelingLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <BreadcrumbJsonLd
        items={[{ name: "Home", path: "/" }, { name: "AI-afdeling", path: "/ai-afdeling" }]}
      />
      {children}
    </>
  );
}
