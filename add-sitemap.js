import { SitemapStream, streamToPromise } from "sitemap";
import { createWriteStream } from "fs";
import { readFileSync } from "fs";
import { fileURLToPath } from "url";
import { dirname, join } from "path";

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
  .map((r) => r.path);

const sitemap = new SitemapStream({ hostname: "https://j1com-j1.com" });

publicRoutes.forEach((route) => {
  sitemap.write({ url: route, changefreq: "weekly", priority: 0.8 });
});
sitemap.end();

streamToPromise(sitemap).then((data) => {
  createWriteStream("./public/sitemap.xml").write(data.toString());
  console.log("Sitemap generated successfully!");
  console.log("Generated URLs:", publicRoutes);
});
