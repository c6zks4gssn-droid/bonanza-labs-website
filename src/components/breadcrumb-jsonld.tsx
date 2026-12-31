const SITE_URL = "https://www.bonanza-labs.com";

export type BreadcrumbItem = { name: string; path: string };

/**
 * Renders a BreadcrumbList JSON-LD block for a page.
 * Items are ordered from Home to the current page; paths may be relative or absolute.
 */
export function BreadcrumbJsonLd({ items }: { items: BreadcrumbItem[] }) {
  const itemListElement = items.map(({ name, path }, index) => ({
    "@type": "ListItem",
    position: index + 1,
    name,
    item: path.startsWith("http") ? path : `${SITE_URL}${path === "/" ? "" : path}`,
  }));
  const schema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement,
  };
  // items are author-authored constants passed by our own pages (never user input),
  // so serialising them into JSON-LD is safe here.
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}
