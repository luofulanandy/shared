import { execSync } from "child_process";

const branches = ["5500bet.co"];

try {
  branches.forEach((branch) => {
    // Create branch
    execSync(`git branch ${branch}`, { stdio: "inherit" });
    execSync(`pnpm modify-gtag`, { stdio: "inherit" });
    // TODO keyword replace
    
    // Custom commands
    // execSync(`node ./scripts/cpy-banner.js 3 ; node ./scripts/cpy-img.js 1 18 ; node ./scripts/shuffle-img.js`, {
    //   stdio: "inherit",
    // });
  });

  console.log("Branches created:");
  // To list branches, uncomment:
  // execSync('git branch', { stdio: 'inherit' });
} catch (error) {
  console.error("Error executing git command:", error.message);
}
