import { SitemapStream, streamToPromise } from 'sitemap';
import { createWriteStream } from 'fs';

const routes = [
  { path: '/', meta: { showNav: true } },
  { path: '/promocoes', meta: { showNav: true } },
  { path: '/slot', meta: { showNav: true } },
  { path: '/games', meta: { showNav: true } },
  { path: '/baixar', meta: { showNav: true } },
  { path: '/sobre', meta: { showNav: true } },
  { path: '/registrar', meta: { showNav: true } },
  { path: '/suporte', meta: { showNav: true } },
  { path: '/servicos', meta: { showNav: true } },
];

const publicRoutes = routes
  .filter(r => r.meta && r.meta.showNav && !r.path.includes(':'))
  .map(r => r.path);

const sitemap = new SitemapStream({ hostname: 'https://j1com-j1.com' });

publicRoutes.forEach(route => {
  sitemap.write({ url: route, changefreq: 'weekly', priority: 0.8 });
});
sitemap.end();

streamToPromise(sitemap).then(data => {
  createWriteStream('./public/sitemap.xml').write(data.toString());
  console.log('Sitemap generated!');
}); 