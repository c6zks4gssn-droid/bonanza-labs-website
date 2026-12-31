import type { Metadata } from "next";

const SITE_URL = "https://www.bonanza-labs.com";

/** Turn a relative path into an absolute URL on the production origin. */
function toAbsolute(href: string | undefined): string | undefined {
  if (!href) return undefined;
  if (href.startsWith("http://") || href.startsWith("https://")) return href;
  return `${SITE_URL}${href.startsWith("/") ? "" : "/"}${href}`;
}

/** Keep each page's social cards aligned with its own Open Graph copy. */
export function withPageSocialMetadata(metadata: Metadata): Metadata {
  const title = metadata.openGraph?.title ?? metadata.title;
  const description = metadata.openGraph?.description ?? metadata.description ?? undefined;
  const images = metadata.openGraph?.images ?? ["/og-bonanzalabs.png"];
  const canonical = metadata.alternates?.canonical;
  const canonicalHref =
    typeof canonical === "string"
      ? canonical
      : canonical instanceof URL
        ? canonical.toString()
        : canonical && typeof canonical === "object" && "url" in canonical
          ? String(canonical.url)
          : undefined;
  // og:url should match the canonical URL; pages that set their own openGraph.url keep it.
  const url = metadata.openGraph?.url ?? toAbsolute(canonicalHref);
  return {
    ...metadata,
    openGraph: {
      ...metadata.openGraph,
      title: title ?? undefined,
      description,
      images,
      ...(url ? { url } : {}),
    },
    twitter: {
      card: "summary_large_image",
      ...metadata.twitter,
      title: title ?? undefined,
      description,
      images: ["/og-bonanzalabs.png"],
    },
  };
}
