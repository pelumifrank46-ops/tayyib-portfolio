import type { MetadataRoute } from "next";

const baseUrl = "https://tayyib-portfolio-roan.vercel.app";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = [
    "",
    "/about",
    "/skills",
    "/projects",
    "/applications",
    "/experience",
    "/career",
    "/contact",
    "/projects/dashboard",
    "/projects/ecommerce",
    "/projects/task-manager",
  ];

  return pages.map((page) => ({
    url: `${baseUrl}${page}`,
    lastModified: new Date(),
    changeFrequency: "monthly",
    priority: page === "" ? 1 : 0.7,
  }));
}