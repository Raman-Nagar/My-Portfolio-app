import { MetadataRoute } from "next";
import { allCaseStudies, SITE } from "@/lib/data";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  const caseStudyRoutes: MetadataRoute.Sitemap = allCaseStudies.map(
    (project) => ({
      url: `${SITE.url}/work/${project.slug}`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.8,
    })
  );

  return [
    {
      url: SITE.url,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 1,
    },
    {
      url: `${SITE.url}/resume`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.7,
    },
    ...caseStudyRoutes,
  ];
}
