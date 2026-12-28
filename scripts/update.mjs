import { execFileSync } from "node:child_process";

// Run locally with gh access to the game. Public builds use only committed snapshots.
for (const script of ["sync-content.mjs", "sync-release.mjs"]) {
  execFileSync(process.execPath, [`scripts/${script}`], { stdio: "inherit" });
}
execFileSync(process.execPath, ["scripts/generate.mjs"], { stdio: "inherit" });
console.log(
  "Content and public files verified. Review the diff, run npm run build, then commit. Rights approval is never changed automatically.",
);
