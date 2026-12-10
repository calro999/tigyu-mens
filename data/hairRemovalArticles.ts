import { HairRemovalClusterArticle } from "@/data/hairRemovalTypes";
import { hairRemovalHubArticle } from "@/data/hairRemovalHubArticle";
import {
  hairRemovalBranch1,
  hairRemovalBranch2,
  hairRemovalBranch3,
} from "@/data/hairRemovalBranches1to3";
import {
  hairRemovalBranch4,
  hairRemovalBranch5,
} from "@/data/hairRemovalBranches4to5";

import {
  hairRemovalBranch6,
  hairRemovalBranch7,
  hairRemovalBranch8,
} from "@/data/hairRemovalBranches6to8";

export const HAIR_REMOVAL_CLUSTER_ARTICLES: HairRemovalClusterArticle[] = [
  hairRemovalHubArticle,
  hairRemovalBranch1,
  hairRemovalBranch2,
  hairRemovalBranch3,
  hairRemovalBranch4,
  hairRemovalBranch5,
  hairRemovalBranch6,
  hairRemovalBranch7,
  hairRemovalBranch8,
];

export function getHairRemovalArticleBySlug(
  slug: string
): HairRemovalClusterArticle | undefined {
  return HAIR_REMOVAL_CLUSTER_ARTICLES.find((a) => a.slug === slug);
}
