import fs from 'fs';
import path from 'path';
import { getMetaByPath } from './src/config/meta.js';

// Meta data mapping based on routes
const getMetaData = (routePath) => {
  return getMetaByPath(routePath);
};

// Function to update canonical URLs and meta tags in HTML files
function updateCanonicalUrlsAndMeta() {
  const distDir = './dist';
  const baseUrl = 'https://3sscom-3ss.com';
  
  // Read all files in dist directory
  const files = fs.readdirSync(distDir);
  
  files.forEach(file => {
    if (file.endsWith('.html')) {
      const filePath = path.join(distDir, file);
      let content = fs.readFileSync(filePath, 'utf8');
      
      // Determine the canonical path based on filename
      let canonicalPath;
      if (file === 'index.html') {
        canonicalPath = '/';
      } else {
        // Remove .html extension and add leading slash
        canonicalPath = '/' + file.replace('.html', '');
      }
      
      const canonicalUrl = baseUrl + canonicalPath;
      
      // Get meta data for this route
      const metaData = getMetaData(canonicalPath);
      
      // console.log(`Updating ${file} -> ${canonicalUrl}`);
      // console.log(`  Title: ${metaData.title}`);
      // console.log(`  Description: ${metaData.description}`);
      
      // Replace the canonical path placeholder
      let updatedContent = content.replace(
        /{{CANONICAL_PATH}}/g,
        canonicalPath
      );
      
      // Update title tag
      updatedContent = updatedContent.replace(
        /<title>[^<]*<\/title>/g,
        `<title>${metaData.title}</title>`
      );
      
      // Update meta description
      updatedContent = updatedContent.replace(
        /<meta name="description" content="[^"]*">/g,
        `<meta name="description" content="${metaData.description}">`
      );
      
      // Update Open Graph title
      updatedContent = updatedContent.replace(
        /<meta property="og:title" content="[^"]*">/g,
        `<meta property="og:title" content="${metaData.title}">`
      );
      
      // Update Open Graph description
      updatedContent = updatedContent.replace(
        /<meta property="og:description" content="[^"]*">/g,
        `<meta property="og:description" content="${metaData.description}">`
      );
      
      // Update Twitter Card title
      updatedContent = updatedContent.replace(
        /<meta name="twitter:title" content="[^"]*">/g,
        `<meta name="twitter:title" content="${metaData.title}">`
      );
      
      // Update Twitter Card description
      updatedContent = updatedContent.replace(
        /<meta name="twitter:description" content="[^"]*">/g,
        `<meta name="twitter:description" content="${metaData.description}">`
      );
      
      // Write the updated content back to the file
      fs.writeFileSync(filePath, updatedContent);
    }
  });
  
  console.log('Canonical URLs and meta tags updated successfully!');
}

// Run the update
updateCanonicalUrlsAndMeta(); 