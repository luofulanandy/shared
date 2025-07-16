import fs from 'fs';
import { execSync } from 'child_process';
import path from 'path';
import { fileURLToPath } from 'url';

// For __dirname in ES modules:
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// 1. Get current git branch name
let branch;
try {
    branch = execSync('git rev-parse --abbrev-ref HEAD').toString().trim();
} catch (e) {
    console.error('Failed to get git branch name.');
    process.exit(1);
}

// 2. Set domain pattern (edit as needed)
const domain = `https://${branch}/`;

// 3. Update sitemap.xml
const sitemapPath = path.join(__dirname, 'public', 'sitemap.xml');
if (fs.existsSync(sitemapPath)) {
    let sitemap = fs.readFileSync(sitemapPath, 'utf8');
    sitemap = sitemap.replace(/<loc>https:\/\/.*?\/<\/loc>/g, `<loc>${domain}</loc>`);
    fs.writeFileSync(sitemapPath, sitemap, 'utf8');
    console.log(`Updated domain in sitemap.xml to ${domain}`);
} else {
    console.warn('sitemap.xml not found.');
}

// 4. Update robots.txt
const robotsPath = path.join(__dirname, 'public', 'robots.txt');
if (fs.existsSync(robotsPath)) {
    let robots = fs.readFileSync(robotsPath, 'utf8');
    robots = robots.replace(/Sitemap: https:\/\/.*?\/sitemap\.xml/g, `Sitemap: ${domain}sitemap.xml`);
    fs.writeFileSync(robotsPath, robots, 'utf8');
    console.log(`Updated domain in robots.txt to ${domain}`);
} else {
    console.warn('robots.txt not found.');
} 