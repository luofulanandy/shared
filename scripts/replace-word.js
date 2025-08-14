import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import { keyword, domain } from "../src/data.js";
// Configuration
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Files to skip
const SKIP_FILES = ["config.js", "package.json", "package-lock.json"];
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

// Function to get old value from data.js
function getOldValueFromData(type) {
  try {
    if (type === "keyword") {
      return keyword;
    } else if (type === "domain") {
      return domain;
    }
    throw new Error(`Unknown type: ${type}`);
  } catch (error) {
    console.error(`Error reading old ${type} from data.js:`, error.message);
    return null;
  }
}

// Main function
async function replaceKeyword() {
  console.log("🔄 Keyword/Domain Replacement Tool\n");

  // Get command line arguments
  const args = process.argv.slice(2);
  const type = args[0]; // 'keyword' or 'domain'
  const newValue = args[1];

  // Check if arguments are provided
  if (!type || !newValue) {
    console.log("❌ Usage: node replaceKeyword.js <type> <newValue>");
    console.log("Types: keyword, domain");
    console.log("Examples:");
    console.log("  node replaceKeyword.js keyword 46e");
    console.log("  node replaceKeyword.js domain newdomain.com");
    process.exit(1);
  }

  // Validate type
  if (!["keyword", "domain"].includes(type)) {
    console.log("❌ Invalid type. Use 'keyword' or 'domain'");
    process.exit(1);
  }

  // Get old value from data.js
  const oldValue = getOldValueFromData(type);
  if (!oldValue) {
    console.log(`❌ Could not read old ${type} from data.js`);
    process.exit(1);
  }

  console.log(`📖 Old ${type} found in data.js: "${oldValue}"`);
  console.log(`📝 New ${type} from command line: "${newValue}"`);

  // Get root directory (parent of scripts folder)
  const rootDir = path.dirname(__dirname);
  console.log(
    `🔍 Searching for "${oldValue}" in project files from root: ${rootDir}\n`
  );

  // Get all files from root directory
  const allFiles = getAllFiles(rootDir);

  // Filter files that contain the old value
  const filesWithKeyword = allFiles.filter((file) => {
    const count = countOccurrences(file, oldValue);
    return count > 0;
  });

  if (filesWithKeyword.length === 0) {
    console.log(`❌ No files found containing the specified ${type}!`);
    return;
  }

  console.log(
    `📁 Found ${filesWithKeyword.length} files containing "${oldValue}":\n`
  );

  // Show files that will be modified
  let totalOccurrences = 0;
  filesWithKeyword.forEach((file) => {
    const count = countOccurrences(file, oldValue);
    totalOccurrences += count;
    const relativePath = path.relative(rootDir, file);
    console.log(`   ${relativePath} (${count} occurrences)`);
  });

  console.log(`\n📊 Total occurrences: ${totalOccurrences}`);

  console.log("\n🔄 Starting replacement...\n");

  // Perform replacement
  let successCount = 0;
  let failCount = 0;
  let totalReplaced = 0;

  filesWithKeyword.forEach((file) => {
    const relativePath = path.relative(rootDir, file);
    const beforeCount = countOccurrences(file, oldValue);

    if (replaceKeywordInFile(file, oldValue, newValue)) {
      const afterCount = countOccurrences(file, newValue);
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
      const relativePath = path.relative(rootDir, file);
      const count = countOccurrences(file, newValue);
      if (count > 0) {
        console.log(
          `   ${relativePath} - Now contains ${count} instances of "${newValue}"`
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
