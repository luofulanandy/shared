import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

/**
 * Recursively search for index.html starting from a directory.
 * Returns the first match found, or null if not found.
 */
function findIndexHtml(startDir) {
  const files = fs.readdirSync(startDir);
  for (const file of files) {
    const fullPath = path.join(startDir, file);
    const stat = fs.statSync(fullPath);
    if (stat.isDirectory()) {
      // Skip node_modules and .git for speed
      if (file === "node_modules" || file === ".git") continue;
      const found = findIndexHtml(fullPath);
      if (found) return found;
    } else if (file === "index.html") {
      return fullPath;
    }
  }
  return null;
}

/**
 * Remove or replace the Google Analytics gtag code in index.html.
 * @param {string} [replacement=""] - Replacement string. If not provided, the gtag block is removed.
 */
export function modifyGtagInIndexHtml(replacement = "") {
  // Start search from project root (one level up from scripts/)
  const projectRoot = path.join(__dirname, "..");
  const indexHtmlPath = findIndexHtml(projectRoot);

  if (!indexHtmlPath) {
    console.error("❌ index.html not found in project!");
    return;
  }

  try {
    let content = fs.readFileSync(indexHtmlPath, "utf8");
    const gtagRegex =
      /<!-- Google tag \(gtag\.js\) -->\s*<script[^>]*src="[^"]*gtag[^"]*"[^>]*><\/script>\s*<script>[\s\S]*?gtag\("config", "[^"]*"\);\s*<\/script>/g;
    const newContent = content.replace(gtagRegex, replacement);
    fs.writeFileSync(indexHtmlPath, newContent, "utf8");
    if (replacement) {
      console.log(`✅ gtag code replaced in ${indexHtmlPath}`);
    } else {
      console.log(`✅ gtag code removed from ${indexHtmlPath}`);
    }
  } catch (error) {
    console.error("❌ Error:", error.message);
  }
}

// CLI usage: node remove-gtag.js [replacement]
if (process.argv[1] && process.argv[1].endsWith('remove-gtag.js')) {
  const replacement = process.argv[2] || "";
  modifyGtagInIndexHtml(replacement);
}
