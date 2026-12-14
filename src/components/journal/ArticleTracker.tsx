"use client";

import { useEffect } from "react";
import { trackEvent } from "@/lib/analytics";

export function ArticleTracker({
  slug,
  category,
}: {
  slug: string;
  category: string;
}) {
  useEffect(() => {
    trackEvent("article_view", {
      article_slug: slug,
      article_category: category,
    });
  }, [slug, category]);

  return null;
}
