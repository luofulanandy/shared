import { execSync, exec } from "child_process";

// Usage: node git-multi-branch.js "branch1,branch2,branch3" "git command"
const [, , branchesArg, gitCmd] = process.argv;

if (!branchesArg || !gitCmd) {
  console.error(
    'Usage: node git-multi-branch.js "branch1,branch2" "git command"'
  );
  process.exit(1);
}

const branches = branchesArg.split(",").map((b) => b.trim());

(async () => {
  for (const branch of branches) {
    try {
      console.log(`\nChecking out ${branch}...`);
      execSync(`git checkout ${branch}`, { stdio: "inherit" });
      console.log(`Running: ${gitCmd}`);
      execSync(gitCmd, { stdio: "inherit" });
      // Check for merge conflicts
      const status = execSync("git status --porcelain", { encoding: "utf8" });
      if (/^UU /m.test(status)) {
        console.error("Merge conflict detected! Aborting.");
        execSync("git merge --abort || git rebase --abort", {
          stdio: "inherit",
        });
        break;
      }
      // Wait 2 seconds before next branch
      await new Promise((res) => setTimeout(res, 2000));
    } catch (err) {
      console.error(`Error on branch ${branch}:`, err.message);
      break;
    }
  }
  console.log("Done.");
})();
