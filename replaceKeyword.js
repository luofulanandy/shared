import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import { domain } from "./src/data.js";
// Configuration
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Files to skip
const SKIP_FILES = ["config.js", "package.json"];
const SKIP_DIRS = ["node_modules", ".git", "dist", "build", ".vscode"];

// Function to check if file should be skipped
function shouldSkipFile(filename) {
  return SKIP_FILES.includes(filename);
}

// Function to check if directory should be skipped
function shouldSkipDir(dirname) {
  return SKIP_DIRS.includes(dirname);
}

// Function to get all files recursively
function getAllFiles(dirPath, fileList = []) {
  try {
    const files = fs.readdirSync(dirPath);

    files.forEach((file) => {
      const filePath = path.join(dirPath, file);
      const stat = fs.statSync(filePath);

      if (stat.isDirectory()) {
        if (!shouldSkipDir(file)) {
          getAllFiles(filePath, fileList);
        }
      } else {
        // Only include text files (skip binary files)
        const ext = path.extname(file).toLowerCase();
        const textExtensions = [
          ".js",
          ".jsx",
          ".ts",
          ".tsx",
          ".vue",
          ".html",
          ".css",
          ".scss",
          ".json",
          ".md",
          ".txt",
          ".yml",
          ".yaml",
        ];

        if (textExtensions.includes(ext) && !shouldSkipFile(file)) {
          fileList.push(filePath);
        }
      }
    });
  } catch (error) {
    console.error(`Error reading directory ${dirPath}:`, error.message);
  }

  return fileList;
}

// Function to replace keyword in a file
function replaceKeywordInFile(filePath, oldDomain, newDomain) {
  try {
    const content = fs.readFileSync(filePath, "utf8");
    const newContent = content.replace(new RegExp(oldDomain, "g"), newDomain);

    if (content !== newContent) {
      fs.writeFileSync(filePath, newContent, "utf8");
      return true;
    }
    return false;
  } catch (error) {
    console.error(`Error processing file ${filePath}:`, error.message);
    return false;
  }
}

// Function to count occurrences in a file
function countOccurrences(filePath, keyword) {
  try {
    const content = fs.readFileSync(filePath, "utf8");
    const regex = new RegExp(keyword, "g");
    const matches = content.match(regex);
    return matches ? matches.length : 0;
  } catch (error) {
    return 0;
  }
}

// Function to get old keyword from data.js
function getoldDomainFromData() {
  try {
    const dataPath = path.join(__dirname, "src/data.js");
    const content = fs.readFileSync(dataPath, "utf8");

    const match = content.match(/export const keyword = ["']([^"']+)["']/);
    if (match) {
      return match[1];
    }

    throw new Error("Could not find keyword export in data.js");
  } catch (error) {
    console.error("Error reading old keyword from data.js:", error.message);
    return null;
  }
}

// Main function
async function replaceKeyword() {
  console.log("🔄 Keyword Replacement Tool\n");

  // Get command line arguments
  const args = process.argv.slice(2);
  const newDomain = args[0];

  // Check if new keyword is provided
  if (!newDomain) {
    console.log("❌ Usage: node replaceKeyword.js <newDomain>");
    console.log("Example: node replaceKeyword.js 76k");
    process.exit(1);
  }

  // Get old keyword from data.js
  const oldDomain = domain;
  if (!oldDomain) {
    console.log("❌ Could not read old keyword from data.js");
    process.exit(1);
  }

  console.log(`📖 Old keyword found in data.js: "${oldDomain}"`);
  console.log(`📝 New keyword from command line: "${newDomain}"`);

  console.log(`\n🔍 Searching for "${oldDomain}" in project files...\n`);

  // Get all files
  const allFiles = getAllFiles(__dirname);

  // Filter files that contain the old keyword
  const filesWithKeyword = allFiles.filter((file) => {
    const count = countOccurrences(file, oldDomain);
    return count > 0;
  });

  if (filesWithKeyword.length === 0) {
    console.log("❌ No files found containing the specified keyword!");
    rl.close();
    return;
  }

  console.log(
    `📁 Found ${filesWithKeyword.length} files containing "${oldDomain}":\n`
  );

  // Show files that will be modified
  let totalOccurrences = 0;
  filesWithKeyword.forEach((file) => {
    const count = countOccurrences(file, oldDomain);
    totalOccurrences += count;
    const relativePath = path.relative(__dirname, file);
    console.log(`   ${relativePath} (${count} occurrences)`);
  });

  console.log(`\n📊 Total occurrences: ${totalOccurrences}`);

  // Ask for confirmation (for future use)
  // const confirm = await askQuestion(
  //   `\n⚠️  Replace "${oldDomain}" with "${newDomain}" in ${filesWithKeyword.length} files? (y/N): `
  // );
  // if (confirm.toLowerCase() !== "y" && confirm.toLowerCase() !== "yes") {
  //   console.log("❌ Operation cancelled.");
  //   rl.close();
  //   return;
  // }

  console.log("\n🔄 Starting replacement...\n");

  console.log(`\n🔄 Starting replacement...\n`);

  // Perform replacement
  let successCount = 0;
  let failCount = 0;
  let totalReplaced = 0;

  filesWithKeyword.forEach((file) => {
    const relativePath = path.relative(__dirname, file);
    const beforeCount = countOccurrences(file, oldDomain);

    if (replaceKeywordInFile(file, oldDomain, newDomain)) {
      const afterCount = countOccurrences(file, newDomain);
      const replaced = beforeCount;

      console.log(`✅ ${relativePath} - Replaced ${replaced} occurrences`);
      successCount++;
      totalReplaced += replaced;
    } else {
      console.log(`❌ ${relativePath} - Failed to replace`);
      failCount++;
    }
  });

  console.log("\n🎉 Replacement complete!");
  console.log(`✅ Successful files: ${successCount}`);
  console.log(`❌ Failed files: ${failCount}`);
  console.log(`📊 Total replacements: ${totalReplaced}`);

  // Show summary of changes
  if (successCount > 0) {
    console.log("\n📋 Summary of changes:");
    filesWithKeyword.forEach((file) => {
      const relativePath = path.relative(__dirname, file);
      const count = countOccurrences(file, newDomain);
      if (count > 0) {
        console.log(
          `   ${relativePath} - Now contains ${count} instances of "${newDomain}"`
        );
      }
    });
  }
}

// Run the script
replaceKeyword().catch((error) => {
  console.error("❌ An error occurred:", error.message);
  process.exit(1);
});
