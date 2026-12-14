export interface JournalArticle {
  slug: string;
  index: string;
  title: string;
  description: string;
  publishedAt: string; // ISO date e.g. "2026-12-15"
  updatedAt?: string;
  category: string;
  readingTime: string;
  tags: string[];
  /**
   * Plain editorial paragraphs written by Aron Roni.
   */
  sections: {
    heading?: string;
    paragraphs: string[];
  }[];
}

/**
 * Editable journal archive for Aron Roni.
 * Keep empty ([]) until Aron writes and publishes authentic articles.
 * Suggested authentic topics for future entries:
 * - My Journey into Programming
 * - What I Am Learning About Python
 * - Exploring C++ and Problem-Solving
 * - Understanding Data Through Visualization
 * - How AI Tools Support My Learning
 * - Turning Programming Concepts into Projects
 */
export const journalArticles: JournalArticle[] = [];
