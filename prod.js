import { execSync } from "child_process";
import fs from "fs";
import path from "path";

// === CONFIGURATION ===
const TARGET_SHARED_FOLDER = "C:/Users/User/Documents/production/andy-prod"; // <-- fixed path

function copyFolderSync(from, to) {
  fs.mkdirSync(to, { recursive: true });
  for (const entry of fs.readdirSync(from, { withFileTypes: true })) {
    const src = path.join(from, entry.name);
    const dest = path.join(to, entry.name);
    if (entry.isDirectory()) {
      copyFolderSync(src, dest);
    } else {
      fs.copyFileSync(src, dest);
    }
  }
}
function removeJpgFiles(directory) {
  for (const entry of fs.readdirSync(directory, { withFileTypes: true })) {
    const fullPath = path.join(directory, entry.name);

    if (entry.isDirectory()) {
      // Recursively process subdirectories
      removeJpgFiles(fullPath);
    } else if (entry.isFile()) {
      // Check if file is a JPG (case insensitive)
      const lowerName = entry.name.toLowerCase();
      if (lowerName.endsWith(".jpg") || lowerName.endsWith(".jpeg")) {
        fs.unlinkSync(fullPath);
      }
    }
  }
}

try {
  // 0. Prepare
  // execSync("npm run preBuild", { stdio: "inherit" });
  execSync("pnpm add-sitemap", { stdio: "inherit" });
  execSync("pnpm preBuild", { stdio: "inherit" });
  // 1. Run build
  execSync("pnpm build", { stdio: "inherit" });

  // 2. Get current branch name
  const branch = execSync("git rev-parse --abbrev-ref HEAD").toString().trim();

  // 3. Prepare target directory
  const targetDir = path.join(TARGET_SHARED_FOLDER);
  if (!fs.existsSync(targetDir)) {
    fs.mkdirSync(targetDir, { recursive: true });
    console.log("Created target directory:", targetDir);
  }

  // 4. Move (copy+remove) dist folder into shared folder, then rename to branch name
  const distPath = path.resolve("dist");
  const tempDest = path.join(targetDir, "dist");
  const branchDest = path.join(targetDir, branch);

  if (!fs.existsSync(distPath)) {
    throw new Error(`dist folder does not exist at ${distPath}`);
  }

  // Remove existing temp dist and branch folder if exist
  if (fs.existsSync(tempDest)) {
    fs.rmSync(tempDest, { recursive: true, force: true });
  }
  if (fs.existsSync(branchDest)) {
    fs.rmSync(branchDest, { recursive: true, force: true });
  }

  // Remove all JPG files from dist/assets before copying
  const distAssetsPath = path.join(distPath, "assets");
  if (fs.existsSync(distAssetsPath)) {
    removeJpgFiles(distAssetsPath);
  }

  copyFolderSync(distPath, tempDest);
  fs.rmSync(distPath, { recursive: true, force: true });

  fs.renameSync(tempDest, branchDest);

  console.log(`Moved 'dist' to '${branchDest}'`);
} catch (err) {
  console.error("Error during move-dist process:", err);
  process.exit(1);
}
