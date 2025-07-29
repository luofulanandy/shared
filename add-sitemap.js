import { SitemapStream } from "sitemap";
import { createWriteStream } from "fs";
import { readFileSync } from "fs";
import { fileURLToPath } from "url";
import { dirname, join } from "path";
import { execSync } from "child_process";
import { streamToPromise } from "sitemap";

// Get current directory
const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

// Read the router file and extract routes
const routerPath = join(__dirname, "src/router/index.js");
const routerContent = readFileSync(routerPath, "utf8");

// Extract routes using regex (simple but effective)
const routesMatch = routerContent.match(
  /export const routes = \[([\s\S]*?)\];/
);
if (!routesMatch) {
  console.error("Could not find routes in router file");
  process.exit(1);
}

// Parse the routes array
const routesText = routesMatch[1];
const routeMatches = routesText.matchAll(
  /{\s*path:\s*"([^"]+)",\s*name:\s*"([^"]+)",\s*meta:\s*{\s*showNav:\s*(true|false)\s*}/g
);

const routes = [];
for (const match of routeMatches) {
  routes.push({
    path: match[1],
    name: match[2],
    meta: { showNav: match[3] === "true" },
  });
}

const publicRoutes = routes
  .filter((r) => r.meta && r.meta.showNav)
  .map((r) => {
    // Apply the same "3ss-" prefix logic as in the router
    if (r.path === "/") return r.path;
    return "/3ss-" + r.path.substring(1);
  });

const branch = execSync("git rev-parse --abbrev-ref HEAD").toString().trim();
const sitemap = new SitemapStream({ hostname: `https://${branch}` });

publicRoutes.forEach((route) => {
  sitemap.write({
    url: route,
    changefreq: "weekly",
    priority: 0.8,
    lastmod: new Date().toISOString(),
  });
});
sitemap.end();

streamToPromise(sitemap).then((data) => {
  // Format the XML with proper indentation
  const xmlString = data.toString();
  const formattedXml = xmlString
    .replace(/></g, ">\n<")
    .replace(/^\s*<urlset/, '<?xml version="1.0" encoding="UTF-8"?>\n<urlset')
    .split("\n")
    .map((line, index) => {
      if (line.includes("<url>")) return "  " + line;
      if (line.includes("<loc>")) return "    " + line;
      if (line.includes("<lastmod>")) return "    " + line;
      if (line.includes("<changefreq>")) return "    " + line;
      if (line.includes("<priority>")) return "    " + line;
      if (line.includes("</url>")) return "  " + line;
      return line;
    })
    .join("\n");

  createWriteStream("./public/sitemap.xml").write(formattedXml);
  console.log("Generated URLs:", publicRoutes);
});
