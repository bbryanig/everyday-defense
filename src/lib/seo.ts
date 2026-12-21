export const BRAND = "PRACTICAL SELF-DEFENSE";
/** Standard per-route head metadata. Member pages are never indexed. */
export function seo(title: string, description: string, index = false) {
  return [
    { title },
    { name: "description", content: description },
    { property: "og:title", content: title },
    { property: "og:description", content: description },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary" },
    ...(index ? [] : [{ name: "robots", content: "noindex" }]),
  ];
}
