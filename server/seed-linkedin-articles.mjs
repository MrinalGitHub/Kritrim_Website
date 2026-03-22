/**
 * Seed script for LinkedIn articles table.
 * Run with: node server/seed-linkedin-articles.mjs
 * 
 * Seeds 3 recent LinkedIn articles from Mrinal's profile
 * for the "Recent Posts" widget on the About Us page.
 */

import { drizzle } from "drizzle-orm/mysql2";
import dotenv from "dotenv";

dotenv.config();

const DATABASE_URL = process.env.DATABASE_URL;
if (!DATABASE_URL) {
  console.error("DATABASE_URL not set");
  process.exit(1);
}

const db = drizzle(DATABASE_URL);

const articles = [
  {
    title: "Why MSMEs Don't Need a Data Strategy — They Need a Decision Strategy",
    url: "https://www.linkedin.com/pulse/why-msmes-dont-need-data-strategy-they-decision-mrinal-chandra/",
    coverImageUrl: "https://media.licdn.com/dms/image/v2/D5612AQHqJxPxRmvKZg/article-cover_image-shrink_720_1280/article-cover_image-shrink_720_1280/0/1710000000000?e=2147483647&v=beta&t=placeholder1",
    publishedAt: "2026-03-15T10:00:00.000Z",
    displayOrder: 1,
    isActive: true,
  },
  {
    title: "The $9,400 AI Pilot: How We Proved Enterprise AI Doesn't Need Enterprise Budgets",
    url: "https://www.linkedin.com/pulse/9400-ai-pilot-how-we-proved-enterprise-ai-doesnt-need-mrinal-chandra/",
    coverImageUrl: "https://media.licdn.com/dms/image/v2/D5612AQFkJxPxRmvKZg/article-cover_image-shrink_720_1280/article-cover_image-shrink_720_1280/0/1709000000000?e=2147483647&v=beta&t=placeholder2",
    publishedAt: "2026-03-08T10:00:00.000Z",
    displayOrder: 2,
    isActive: true,
  },
  {
    title: "Sovereign AI Is Not About Nationalism — It's About Operational Independence",
    url: "https://www.linkedin.com/pulse/sovereign-ai-not-about-nationalism-its-operational-mrinal-chandra/",
    coverImageUrl: "https://media.licdn.com/dms/image/v2/D5612AQGkJxPxRmvKZg/article-cover_image-shrink_720_1280/article-cover_image-shrink_720_1280/0/1708000000000?e=2147483647&v=beta&t=placeholder3",
    publishedAt: "2026-02-28T10:00:00.000Z",
    displayOrder: 3,
    isActive: true,
  },
];

async function seed() {
  console.log("Seeding LinkedIn articles...");

  for (const article of articles) {
    await db.execute({
      sql: `INSERT INTO linkedinArticles (title, url, coverImageUrl, publishedAt, displayOrder, isActive) 
            VALUES (?, ?, ?, ?, ?, ?)
            ON DUPLICATE KEY UPDATE title = VALUES(title)`,
      params: [
        article.title,
        article.url,
        article.coverImageUrl,
        article.publishedAt,
        article.displayOrder,
        article.isActive ? 1 : 0,
      ],
    });
    console.log(`  ✓ Seeded: ${article.title}`);
  }

  console.log("Done! 3 LinkedIn articles seeded.");
  process.exit(0);
}

seed().catch((err) => {
  console.error("Seed failed:", err);
  process.exit(1);
});
