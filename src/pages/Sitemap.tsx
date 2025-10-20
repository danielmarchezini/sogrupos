import { useEffect } from "react";
import { mockGroups, mockBlogPosts } from "@/lib/mockData";
import { SITE_URL } from "@/lib/seo";

const Sitemap = () => {
  useEffect(() => {
    const approvedGroups = mockGroups.filter((g) => g.status === "approved");
    const publishedPosts = mockBlogPosts.filter((p) => p.published);

    const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>${SITE_URL}/</loc>
    <changefreq>daily</changefreq>
    <priority>1.0</priority>
  </url>
  <url>
    <loc>${SITE_URL}/blog</loc>
    <changefreq>weekly</changefreq>
    <priority>0.8</priority>
  </url>
  <url>
    <loc>${SITE_URL}/plans</loc>
    <changefreq>monthly</changefreq>
    <priority>0.8</priority>
  </url>
  <url>
    <loc>${SITE_URL}/create-group</loc>
    <changefreq>monthly</changefreq>
    <priority>0.7</priority>
  </url>
${approvedGroups
  .map(
    (group) => `  <url>
    <loc>${SITE_URL}/grupo-whats/${group.slug}</loc>
    <lastmod>${new Date(group.created_at).toISOString().split("T")[0]}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.8</priority>
  </url>`
  )
  .join("\n")}
${publishedPosts
  .map(
    (post) => `  <url>
    <loc>${SITE_URL}/blog/${post.slug}</loc>
    <lastmod>${new Date(post.updated_at || post.created_at).toISOString().split("T")[0]}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.6</priority>
  </url>`
  )
  .join("\n")}
</urlset>`;

    // Set content type and body
    const blob = new Blob([sitemap], { type: "application/xml" });
    const url = URL.createObjectURL(blob);
    
    // Replace entire document with XML
    document.open();
    document.write(sitemap);
    document.close();
    document.documentElement.setAttribute("xmlns", "http://www.sitemaps.org/schemas/sitemap/0.9");
  }, []);

  return null;
};

export default Sitemap;
