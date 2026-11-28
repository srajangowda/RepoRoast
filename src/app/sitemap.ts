import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl =
    process.env.NEXT_PUBLIC_APP_URL ||
    (process.env.VERCEL_URL
      ? `https://${process.env.VERCEL_URL}`
      : "https://reporoast.dev");

  return [
    { url: `${baseUrl}/`, changeFrequency: "daily", priority: 1.0 },
    { url: `${baseUrl}/how-it-works`, changeFrequency: "weekly", priority: 0.8 },
    { url: `${baseUrl}/compare`, changeFrequency: "weekly", priority: 0.8 },
    { url: `${baseUrl}/privacy`, changeFrequency: "monthly", priority: 0.4 },
    { url: `${baseUrl}/u/torvalds`, changeFrequency: "daily", priority: 0.7 },
    { url: `${baseUrl}/u/alexdev`, changeFrequency: "daily", priority: 0.7 },
  ];
}
