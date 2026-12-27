import type { MetadataRoute } from "next";
import { quikliApp } from "@/app/quikli/_content/config";
import { siteConfig } from "@/content/site";
import { getAllPosts } from "@/lib/posts";

export default function sitemap(): MetadataRoute.Sitemap {
  const { url, showBlog } = siteConfig;
  const blog = [
    { url: `${url}/blog` },
    ...getAllPosts().map((post) => ({
      url: `${url}/blog/${post.slug}`,
      lastModified: post.date || undefined,
    })),
  ];

  return [
    { url },
    {
      url: `${url}/quikli/privacy-policy`,
      lastModified: quikliApp.lastUpdated,
    },
    { url: `${url}/quikli/support` },
    ...(showBlog ? blog : []),
  ];
}
