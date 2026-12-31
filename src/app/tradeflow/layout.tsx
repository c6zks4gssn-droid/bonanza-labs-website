import { BreadcrumbJsonLd } from "@/components/breadcrumb-jsonld";
import { withPageSocialMetadata } from "@/lib/page-metadata";
import type { Metadata } from "next";

export const metadata: Metadata = withPageSocialMetadata({
  title: "TradeFlow — offertes en opvolging automatiseren",
  description:
    "TradeFlow helpt bouw- en installatiebedrijven aanvraag, offerte en opvolging overzichtelijker te maken, met menselijke controle op prijs.",
  alternates: {
    canonical: "https://www.bonanza-labs.com/tradeflow",
  },
  openGraph: {
    title: "TradeFlow — van aanvraag naar offerte en opvolging",
    description:
      "Praktische workflow-automatisering voor bouw- en installatiebedrijven.",
    url: "https://www.bonanza-labs.com/tradeflow",
    type: "website",
  },
});

export default function TradeFlowLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <BreadcrumbJsonLd items={[{ name: "Home", path: "/" }, { name: "TradeFlow", path: "/tradeflow" }]} />
      {children}
    </>
  );
}
