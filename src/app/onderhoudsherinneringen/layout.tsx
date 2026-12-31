import { BreadcrumbJsonLd } from "@/components/breadcrumb-jsonld";
import { withPageSocialMetadata } from "@/lib/page-metadata";
import type { Metadata } from "next";

export const metadata: Metadata = withPageSocialMetadata({
  title: "Onderhoudsherinneringen voor installateurs",
  description:
    "TradeFlow Onderhoud herinnert klanten van installateurs aan onderhoud: cv-ketel, warmtepomp of airco. Klant kiest zelf een moment. Vanaf €995 excl. btw.",
  alternates: {
    canonical: "https://www.bonanza-labs.com/onderhoudsherinneringen",
  },
  openGraph: {
    title: "TradeFlow Onderhoud — jaarlijks onderhoud plannen zonder bellen",
    description:
      "Onderhoudsherinneringen en planning voor installatiebedrijven, met overzicht van wie is ingepland en wie nog niet.",
    url: "https://www.bonanza-labs.com/onderhoudsherinneringen",
    type: "website",
  },
});

export default function OnderhoudsherinneringenLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <BreadcrumbJsonLd items={[{ name: "Home", path: "/" }, { name: "Onderhoudsherinneringen", path: "/onderhoudsherinneringen" }]} />
      {children}
    </>
  );
}
