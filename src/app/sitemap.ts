import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: "https://www.temaricom.tech",
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: "https://www.temaricom.tech/about",
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: "https://www.temaricom.tech/privacy",
      changeFrequency: "yearly",
      priority: 0.3,
    },
    {
      url: "https://www.temaricom.tech/terms",
      changeFrequency: "yearly",
      priority: 0.3,
    },
  ];
}
