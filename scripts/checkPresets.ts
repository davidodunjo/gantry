import { readdirSync, readFileSync } from "node:fs";
import { join, resolve } from "node:path";
import { pathToFileURL } from "node:url";
import { checkContrast, checkMotionSync } from "../registry/gantry-tokens";

const presetDirectory = "registry/presets";
const contractDirectory = "src/design";

function tokenNames(path: string) {
    const css = readFileSync(path, "utf8");
    const root = css.slice(css.indexOf(":root {"), css.indexOf("\n}", css.indexOf(":root {")));
    return new Set([...root.matchAll(/--([\w-]+):/g)].map((match) => match[1]));
}

async function moduleKeys(path: string, exportName: string) {
    const module = await import(pathToFileURL(resolve(path)).href);
    return new Set(Object.keys(module[exportName] ?? {}));
}

function difference(expected: Set<string>, actual: Set<string>) {
    return {
        missing: [...expected].filter((name) => !actual.has(name)),
        extra: [...actual].filter((name) => !expected.has(name)),
    };
}

const contractTokens = tokenNames(join(contractDirectory, "tokens.css"));
const contractModules = {
    "motion.ts": ["duration", "ease", "transitions", "motionPresets"],
    "sound.ts": ["sounds"],
} as const;
const problems: string[] = [];

for (const preset of readdirSync(presetDirectory)) {
    const directory = join(presetDirectory, preset);
    const files = new Set(readdirSync(directory));
    const designDirectory = files.has("tokens.css") ? directory : contractDirectory;

    if (!files.has("taste.md")) problems.push(`${directory}: taste.md is missing.`);
    if (files.has("tokens.css")) {
        const { missing, extra } = difference(
            contractTokens,
            tokenNames(join(directory, "tokens.css")),
        );
        if (missing.length)
            problems.push(
                `${directory}/tokens.css: missing ${missing.map((name) => `--${name}`).join(", ")}`,
            );
        if (extra.length)
            problems.push(
                `${directory}/tokens.css: not in the contract ${extra.map((name) => `--${name}`).join(", ")}`,
            );
    }
    for (const [file, exports] of Object.entries(contractModules)) {
        if (!files.has(file)) continue;
        for (const exportName of exports) {
            const { missing } = difference(
                await moduleKeys(join(contractDirectory, file), exportName),
                await moduleKeys(join(directory, file), exportName),
            );
            if (missing.length)
                problems.push(
                    `${directory}/${file}: ${exportName} is missing ${missing.join(", ")}`,
                );
        }
    }
    problems.push(
        ...checkContrast(join(designDirectory, "tokens.css")).map((line) => `${preset}: ${line}`),
    );
    problems.push(...(await checkMotionSync(designDirectory)).map((line) => `${preset}: ${line}`));
}

if (problems.length > 0) {
    console.log(problems.join("\n"));
    process.exit(1);
}
console.log(
    `Presets: ${readdirSync(presetDirectory).length} match the contract and pass contrast.`,
);
