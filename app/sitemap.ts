import { MetadataRoute } from "next";
import { getAllPosts } from "@/data/posts";
import { HAIR_REMOVAL_CLUSTER_ARTICLES } from "@/data/hairRemovalArticles";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://tigyu-mens.vercel.app";
  const now = new Date(Math.max(...getAllPosts().map((p) => new Date(p.date.replace(/\./g, "-")).getTime())));
  const posts = getAllPosts();

  const staticRoutes: MetadataRoute.Sitemap = [
    {
      url: `${baseUrl}/`,
      lastModified: now,
      changeFrequency: "daily",
      priority: 1.0,
    },
    {
      url: `${baseUrl}/curriculum`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${baseUrl}/reviews`,
      lastModified: now,
      changeFrequency: "daily",
      priority: 0.9,
    },
    {
      url: `${baseUrl}/ranking`,
      lastModified: now,
      changeFrequency: "daily",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/profile`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.6,
    },
    {
      url: `${baseUrl}/contact`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.5,
    },
    {
      url: `${baseUrl}/privacy`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.4,
    },
  ];

  const postRoutes: MetadataRoute.Sitemap = posts.map((post) => ({
    url: `${baseUrl}/posts/${post.slug}`,
    lastModified: new Date(post.date.replace(/\./g, "-")),
    changeFrequency: "weekly",
    priority: 0.85,
  }));

  const clusterRoutes: MetadataRoute.Sitemap = HAIR_REMOVAL_CLUSTER_ARTICLES.filter(
    (a) => !a.hiddenFromFeed
  ).map((article) => ({
    url: `${baseUrl}/posts/${article.slug}`,
    lastModified: new Date(article.date),
    changeFrequency: "weekly",
    priority: article.isHub ? 0.95 : 0.85,
  }));

  return [...staticRoutes, ...clusterRoutes, ...postRoutes];
}
