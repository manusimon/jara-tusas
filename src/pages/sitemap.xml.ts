import type { APIRoute } from "astro";
import { isIndexable, siteConfig } from "../config/site";

function escapeXml(value: string) {
  return value.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");
}

export const GET: APIRoute = ({ site }) => {
  const urls = site && isIndexable(site)
    ? siteConfig.indexablePaths.map((path) => {
        const location = escapeXml(new URL(path, site).href);
        return `  <url><loc>${location}</loc></url>`;
      })
    : [];

  const xml = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...urls,
    "</urlset>",
  ].join("\n");

  return new Response(xml + "\n", {
    headers: { "Content-Type": "application/xml; charset=utf-8" },
  });
};
