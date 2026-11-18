import { spawnSync } from "node:child_process";
import { existsSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { lintFiles } from "./gantry-lint";
import { checkContrast, checkMotionSync } from "./gantry-tokens";

const designDirectory = existsSync("src/design") ? "src/design" : "design";

function run(label: string, command: string, args: string[]) {
    const result = spawnSync(command, args, {
        stdio: "inherit",
        shell: process.platform === "win32",
    });
    if (result.status !== 0) {
        console.log(`\n${label} failed.`);
        return false;
    }
    return true;
}

const args = process.argv.slice(2);
let passed = true;

if (!args.includes("--skip-app")) {
    const app = await lintFiles(["src"], "app");
    if (app.problems.length > 0) {
        console.log(app.problems.join("\n"));
        passed = false;
    }
    console.log(`Lint: ${app.problems.length} breaks, ${app.exceptions.length} design exceptions.`);
}

if (args.includes("--components")) {
    const components = await lintFiles(["src/components/ui"], "components");
    if (components.problems.length > 0) {
        console.log(components.problems.join("\n"));
        passed = false;
    }
    console.log(`Component tokens: ${components.problems.length} breaks.`);
}

const contrast = checkContrast(`${designDirectory}/tokens.css`);
if (contrast.length > 0) {
    console.log(contrast.join("\n"));
    passed = false;
}
console.log(`Contrast: ${contrast.length} failures.`);

const motion = await checkMotionSync(designDirectory);
if (motion.length > 0) {
    console.log(motion.join("\n"));
    passed = false;
}
console.log(`Motion sync: ${motion.length} mismatches.`);

if (!args.includes("--no-types")) {
    passed = run("Typecheck", "bunx", ["tsc", "--noEmit"]) && passed;
    console.log("Typecheck: done.");
}

if (args.includes("--shots")) {
    passed =
        run("Screenshots", "bun", [
            join(dirname(fileURLToPath(import.meta.url)), "gantry-shots.ts"),
        ]) && passed;
}

if (!passed) {
    console.log("\nbun run check failed. Fix every line above; each message names the fix.");
    process.exit(1);
}
console.log("\nbun run check passed.");
