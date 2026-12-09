// Shared SEO helpers so every page gets a canonical URL and matching
// Open Graph / Twitter data without repeating it.
export const siteUrl = "https://apexrevsolutions.com";
export const siteName = "APEX REVENUE SOLUTIONS";
const shareImage = "/brand/apex-logo-full.png";

export function pageMeta({ title, description, path = "/" }) {
  const full = title ? `${title} | ${siteName}` : undefined;
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title: full || title || siteName,
      description,
      url: path,
      siteName,
      type: "website",
      locale: "en_US",
      images: [shareImage],
    },
    twitter: {
      card: "summary_large_image",
      title: full || title || siteName,
      description,
      images: [shareImage],
    },
  };
}
