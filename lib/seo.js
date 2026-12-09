// Shared SEO helpers so every page gets a canonical URL and matching
// Open Graph / Twitter data without repeating it.
export const siteUrl = "https://apexrevsolutions.com";
export const siteName = "APEX REVENUE SOLUTIONS";
const shareImage = "/brand/apex-logo-full.png";

// Google shows about 160 characters of a description. Add the extra sentence
// only when it still fits, and cut an over-long description at a word break.
export function fitDescription(main, extra = "", max = 160) {
  const withExtra = extra ? `${main} ${extra}` : main;
  if (withExtra.length <= max) return withExtra;
  if (main.length <= max) return main;
  const cut = main.slice(0, max - 1);
  return `${cut.slice(0, cut.lastIndexOf(" ")).replace(/[,;:.\s]+$/, "")}…`;
}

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
