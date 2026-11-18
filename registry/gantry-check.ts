import { spawnSync } from "node:child_process";
import { existsSync, readFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { checkContrast } from "./gantry-contrast";
import { lintFiles } from "./gantry-lint";

const designDirectory = existsSync("src/design") ? "src/design" : "design";

async function checkMotionSync() {
    const tokensPath = `${designDirectory}/tokens.css`;
    const motionPath = `${designDirectory}/motion.ts`;
    if (!existsSync(tokensPath) || !existsSync(motionPath)) return [];
    const css = readFileSync(tokensPath, "utf8");
    const { duration, ease } = await import(pathToFileURL(resolve(motionPath)).href);
    const problems: string[] = [];

    for (const match of css.matchAll(/--motion-duration-([\w-]+):\s*([\d.]+)ms;/g)) {
        const [, name, milliseconds] = match;
        const seconds = duration?.[name];
        if (seconds === undefined) {
            problems.push(
                `${motionPath}: motion-sync: \`duration.${name}\` is missing. tokens.css defines --motion-duration-${name}; CSS and Motion must share one scale.`,
            );
        } else if (Math.abs(seconds * 1000 - Number(milliseconds)) > 0.5) {
            problems.push(
                `${motionPath}: motion-sync: \`duration.${name}\` is ${seconds * 1000}ms but tokens.css says ${milliseconds}ms. Change both together.`,
            );
        }
    }

    for (const match of css.matchAll(/--motion-ease-([\w-]+):\s*cubic-bezier\(([^)]+)\);/g)) {
        const [, name, points] = match;
        const css = points.split(",").map(Number);
        const js = ease?.[name];
        if (
            !Array.isArray(js) ||
            js.some((value: number, index: number) => Math.abs(value - css[index]) > 0.001)
        ) {
            problems.push(
                `${motionPath}: motion-sync: \`ease.${name}\` does not match --motion-ease-${name} (${points}). Change both together.`,
            );
        }
    }
    return problems;
}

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

const motion = await checkMotionSync();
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
