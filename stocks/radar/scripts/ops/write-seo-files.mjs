#!/usr/bin/env node
/**
 * Writes public/robots.txt, public/sitemap.xml, and public/ads.txt
 * from STOCKS_RADAR_SITE + PUBLIC_ADSENSE_CLIENT (build-time).
 */

import { writeFileSync } from "node:fs";
import { resolve, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), "../..");
const PUBLIC = resolve(ROOT, "public");

const rawSite = (process.env.STOCKS_RADAR_SITE ?? "https://stockswatch.cc").replace(
  /\/$/,
  "",
);
const site = rawSite.startsWith("http") ? rawSite : `https://${rawSite}`;
const client = ""; // No advertising in the personal site.

const robots = `User-agent: *
Allow: /

Sitemap: ${site}/sitemap.xml
`;

const sitemapPages = [
  { path: "/reading", changefreq: "weekly", priority: "0.9" },
  { path: "/references", changefreq: "monthly", priority: "0.7" },
  { path: "/links", changefreq: "monthly", priority: "0.8" },
  { path: "/", changefreq: "monthly", priority: "1.0" },
  { path: "/guides", changefreq: "monthly", priority: "0.8" },
  { path: "/resources", changefreq: "monthly", priority: "0.6" },
  { path: "/consulting", changefreq: "monthly", priority: "0.8" },
  { path: "/about", changefreq: "monthly", priority: "0.5" },
  { path: "/guides/before-you-automate", changefreq: "monthly", priority: "0.8" },
  { path: "/guides/ai-output-you-can-check", changefreq: "monthly", priority: "0.8" },
  { path: "/guides/starting-smaller", changefreq: "monthly", priority: "0.8" },
  { path: "/privacy", changefreq: "yearly", priority: "0.3" },
];
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${sitemapPages.map(({ path, changefreq, priority }) => `  <url>
    <loc>${site}${path}</loc>
    <changefreq>${changefreq}</changefreq>
    <priority>${priority}</priority>
  </url>`).join("\n")}
</urlset>
`;

writeFileSync(resolve(PUBLIC, "robots.txt"), robots);
writeFileSync(resolve(PUBLIC, "sitemap.xml"), sitemap);
console.log(`✓ robots.txt + sitemap.xml → ${site}`);

if (client && /^ca-pub-\d+$/i.test(client)) {
  const pub = client.replace(/^ca-pub-/i, "pub-");
  const adsTxt = `google.com, ${pub}, DIRECT, f08c47fec0942fa0\n`;
  writeFileSync(resolve(PUBLIC, "ads.txt"), adsTxt);
  console.log(`✓ ads.txt (${pub})`);
} else {
  // Keep a stub so the CDN always has /ads.txt once enabled
  const stub =
    "# Set PUBLIC_ADSENSE_CLIENT=ca-pub-... at build time to publish ads.txt\n";
  writeFileSync(resolve(PUBLIC, "ads.txt"), stub);
  console.log("✓ ads.txt (stub — set PUBLIC_ADSENSE_CLIENT to publish)");
}
