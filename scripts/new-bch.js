import { execSync } from "child_process";

const branches = [
  // "5500bet.co",
];

try {
  branches.forEach((branch) => {
    // Create branch
    execSync(`git branch ${branch}`, { stdio: "inherit" });
    // Custom commands
    execSync(`node cpy-banner 3 ; node cpy-img.js 1 18 ; node cpy-logo ; node shuffle-imgs`, {
      stdio: "inherit",
    });
  });

  console.log("Branches created:");
  // To list branches, uncomment:
  // execSync('git branch', { stdio: 'inherit' });
} catch (error) {
  console.error("Error executing git command:", error.message);
}
