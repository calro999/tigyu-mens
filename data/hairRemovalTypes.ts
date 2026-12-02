import type { ReactNode } from "react";

export interface SourceCitation {
  label: string;
  url: string;
  confirmedDate: string;
  note?: string;
}

export interface ClusterTocItem {
  id: string;
  label: string;
}

export interface ClusterFaqItem {
  q: string;
  a: string;
}

export interface ClusterInternalLink {
  slug: string;
  title: string;
  badge: string;
  summary: string;
}

export interface HairRemovalClusterArticle {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  categoryEn: string;
  date: string;
  readTime: string;
  heroImage: string;
  tags: string[];
  targetAudience: string;
  isHub?: boolean;
  hiddenFromFeed?: boolean;
  toc: ClusterTocItem[];
  faqs: ClusterFaqItem[];
  sources: SourceCitation[];
  relatedClusterLinks: ClusterInternalLink[];
  renderBody: () => ReactNode;
}
