import { execSync } from "child_process";

const branches = [
  // "j1t.top",
];

try {
  branches.forEach((branch) => {
    // Create branch
    execSync(`git branch ${branch}`, { stdio: "inherit" });
  });

  console.log("Branches created:");
  // To list branches, uncomment:
  // execSync('git branch', { stdio: 'inherit' });
} catch (error) {
  console.error("Error executing git command:", error.message);
}
