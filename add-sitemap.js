import { SitemapStream, streamToPromise } from 'sitemap';
import { createWriteStream } from 'fs';
import path from 'path';
import { fileURLToPath, pathToFileURL } from 'url';

// For __dirname in ES modules
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Dynamically import router config as file:// URL
const routerPath = path.resolve(__dirname, './src/router/index.js');
const routerConfig = await import(pathToFileURL(routerPath).href);

// Extract routes array
const routes = routerConfig.routes || routerConfig.default?.options?.routes || [];

// Filter public routes and strip .html for canonical URLs
const publicRoutes = routes
  .filter(r => (r.meta ? r.meta.showNav : r.showNav))
  .map(r => r.path.replace(/\.html$/, ''));

const sitemap = new SitemapStream({ hostname: 'https://j1com-j1.com' });

publicRoutes.forEach(route => {
  sitemap.write({ url: route, changefreq: 'weekly', priority: 0.8 });
});
sitemap.end();

streamToPromise(sitemap).then(data => {
  createWriteStream('./public/sitemap.xml').write(data.toString());
  console.log('Sitemap generated!');
}); 