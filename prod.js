import { execSync } from "child_process";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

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

try {
  // 0. Prepare
  // execSync("npm run preBuild", { stdio: "inherit" });
  execSync("node add-sitemap.js", { stdio: "inherit" });
  // 1. Run build
  console.log("Running build...");
  execSync("npm run build", { stdio: "inherit" });

  // 2. Get current branch name
  const branch = execSync("git rev-parse --abbrev-ref HEAD").toString().trim();
  console.log("Current branch:", branch);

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

  copyFolderSync(distPath, tempDest);
  fs.rmSync(distPath, { recursive: true, force: true });

  fs.renameSync(tempDest, branchDest);

  console.log(`Moved 'dist' to '${branchDest}'`);
} catch (err) {
  console.error("Error during move-dist process:", err);
  process.exit(1);
}
