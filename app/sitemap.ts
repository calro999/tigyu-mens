import { MetadataRoute } from "next";
import { getAllPosts } from "@/data/posts";
import { HAIR_REMOVAL_CLUSTER_ARTICLES } from "@/data/hairRemovalArticles";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://tigyu-mens.vercel.app";
  const posts = getAllPosts();

  const staticRoutes: MetadataRoute.Sitemap = [
    {
      url: `${baseUrl}/`,
      lastModified: new Date(),
      changeFrequency: "daily",
      priority: 1.0,
    },
    {
      url: `${baseUrl}/curriculum`,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${baseUrl}/reviews`,
      lastModified: new Date(),
      changeFrequency: "daily",
      priority: 0.9,
    },
    {
      url: `${baseUrl}/ranking`,
      lastModified: new Date(),
      changeFrequency: "daily",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/profile`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.6,
    },
    {
      url: `${baseUrl}/contact`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.5,
    },
    {
      url: `${baseUrl}/privacy`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.4,
    },
  ];

  const postRoutes: MetadataRoute.Sitemap = posts.map((post) => ({
    url: `${baseUrl}/posts/${post.slug}`,
    lastModified: new Date(),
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
