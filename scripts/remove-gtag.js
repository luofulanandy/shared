import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const htmlFile = path.join(__dirname, 'index.html');

try {
  // Read the HTML file
  let content = fs.readFileSync(htmlFile, 'utf8');
  
  // Use regex to match and remove the gtag code block
  // This pattern matches the comment and both script tags
  const gtagRegex = /<!-- Google tag \(gtag\.js\) -->\s*<script[^>]*src="[^"]*gtag[^"]*"[^>]*><\/script>\s*<script>[\s\S]*?gtag\("config", "[^"]*"\);\s*<\/script>/g;
  
  // Remove the gtag block
  const newContent = content.replace(gtagRegex, '');
  
  // Write back to file
  fs.writeFileSync(htmlFile, newContent, 'utf8');
  
  console.log('✅ Google Analytics gtag code removed successfully!');
  
} catch (error) {
  console.error('❌ Error:', error.message);
}
