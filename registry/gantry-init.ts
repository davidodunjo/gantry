import {
    copyFileSync,
    existsSync,
    mkdirSync,
    readFileSync,
    readdirSync,
    writeFileSync,
} from "node:fs";
import { dirname as nativeDirname } from "node:path";
import { dirname, join, relative } from "node:path/posix";
import { fileURLToPath } from "node:url";

const scriptDirectory = nativeDirname(fileURLToPath(import.meta.url));
const args = process.argv.slice(2);
const force = args.includes("--force");
const keepCss = args.includes("--keep-css");
const presetIndex = args.indexOf("--preset");
const designDirectory = "src/design";
const presetsDirectory = join(designDirectory, "presets");
const report: string[] = [];

function read(path: string) {
    return readFileSync(path, "utf8").replace(/\r\n/g, "\n");
}

function write(path: string, content: string) {
    const directory = dirname(path);
    if (!existsSync(directory)) mkdirSync(directory, { recursive: true });
    writeFileSync(path, content);
}

function availablePresets() {
    return existsSync(presetsDirectory) ? readdirSync(presetsDirectory) : [];
}

function choosePreset() {
    const presets = availablePresets();
    const requested = presetIndex >= 0 ? args[presetIndex + 1] : undefined;
    if (requested && !presets.includes(requested)) {
        console.log(`No preset "${requested}". Choose one of: ${presets.join(", ")}.`);
        process.exit(1);
    }
    return requested ?? "soft-modern";
}

function installPreset(preset: string) {
    const source = join(presetsDirectory, preset);
    const designReady = ["tokens.css", "motion.ts", "sound.ts"].every((file) =>
        existsSync(join(designDirectory, file)),
    );
    if (!existsSync(source) && designReady) {
        report.push(`Kept the existing values in ${designDirectory}.`);
        return;
    }
    if (!existsSync(source)) {
        report.push(
            `Presets are missing from ${presetsDirectory}. Install them with the Gantry init item first.`,
        );
        return;
    }
    for (const file of ["tokens.css", "motion.ts", "sound.ts"]) {
        const target = join(designDirectory, file);
        if (existsSync(target) && !force) {
            report.push(`Kept ${target}. Pass --force to replace it with ${preset}.`);
            continue;
        }
        copyFileSync(join(source, file), target);
        report.push(`Wrote ${target} from ${preset}.`);
    }

    const tastePath = join(designDirectory, "taste.md");
    const presetTaste = read(join(source, "taste.md"));
    if (!existsSync(tastePath)) {
        write(tastePath, presetTaste);
        report.push(`Wrote ${tastePath}.`);
    } else if (force) {
        const current = read(tastePath);
        const decisions = current.includes("## Decisions")
            ? current.slice(current.indexOf("## Decisions"))
            : "";
        const base = presetTaste.slice(0, presetTaste.indexOf("## Decisions"));
        write(
            tastePath,
            `${base}${decisions || presetTaste.slice(presetTaste.indexOf("## Decisions"))}`,
        );
        report.push(`Moved ${tastePath} to ${preset} and kept its Decisions.`);
    }
}

function removeBlock(css: string, opener: RegExp, mustContain: string) {
    const match = opener.exec(css);
    if (!match) return css;
    let depth = 0;
    for (let index = match.index; index < css.length; index++) {
        if (css[index] === "{") depth++;
        if (css[index] === "}") {
            depth--;
            if (depth === 0) {
                const block = css.slice(match.index, index + 1);
                if (!block.includes(mustContain)) return css;
                return removeBlock(
                    css.slice(0, match.index) + css.slice(index + 1).replace(/^\n+/, "\n"),
                    opener,
                    mustContain,
                );
            }
        }
    }
    return css;
}

function wireCss() {
    const components = existsSync("components.json") ? JSON.parse(read("components.json")) : {};
    const cssPath: string = components?.tailwind?.css ?? "src/index.css";
    if (!existsSync(cssPath)) {
        report.push(
            `No CSS at ${cssPath}. Import src/design/tokens.css and src/gantry.css from your main stylesheet.`,
        );
        return;
    }
    let css = read(cssPath);
    const original = css;
    if (!keepCss) {
        css = removeBlock(css, /(^|\n):root\s*\{/, "--background");
        css = removeBlock(css, /(^|\n)\.dark\s*\{/, "--background");
        css = removeBlock(css, /(^|\n)@theme inline\s*\{/, "--color-background");
        css = removeBlock(css, /(^|\n)@layer base\s*\{/, "@apply bg-background");
    }

    const toImport = (path: string) => {
        const relativePath = relative(dirname(cssPath), path).replaceAll("\\", "/");
        return relativePath.startsWith(".") ? relativePath : `./${relativePath}`;
    };
    for (const path of [join(designDirectory, "tokens.css"), "src/gantry.css"]) {
        const line = `@import "${toImport(path)}";`;
        if (css.includes(line)) continue;
        const imports = [...css.matchAll(/^@import [^;]+;$/gm)];
        const last = imports.at(-1);
        const at = last ? (last.index ?? 0) + last[0].length : 0;
        css = `${css.slice(0, at)}${at ? "\n" : ""}${line}${at ? "" : "\n"}${css.slice(at)}`;
    }

    if (css !== original) {
        write(join(designDirectory, ".init-backup.css"), original);
        write(cssPath, css);
        report.push(
            `Wired ${cssPath} to the design tokens and removed shadcn's duplicate theme blocks (backup in ${designDirectory}/.init-backup.css).`,
        );
    }
}

function wirePackageScripts() {
    const packageJson = JSON.parse(read("package.json"));
    packageJson.scripts ??= {};
    const scripts: Record<string, string> = {
        check: "bun scripts/gantry-check.ts",
        "lint:design": "bun scripts/gantry-lint.ts",
        shots: "bun scripts/gantry-shots.ts",
    };
    let changed = false;
    for (const [name, command] of Object.entries(scripts)) {
        if (packageJson.scripts[name] === command) continue;
        if (packageJson.scripts[name] && !force) {
            report.push(`Kept the existing "${name}" script. Pass --force to point it at Gantry.`);
            continue;
        }
        packageJson.scripts[name] = command;
        changed = true;
    }
    if (changed) {
        write("package.json", `${JSON.stringify(packageJson, null, 4)}\n`);
        report.push("Added check, lint:design and shots scripts.");
    }
}

function wireAgents() {
    const start = "<!-- gantry:design:start -->";
    const end = "<!-- gantry:design:end -->";
    const block = `${start}\n${read(`${scriptDirectory}/gantry-agents.md`).trim()}\n${end}`;
    const current = existsSync("AGENTS.md") ? read("AGENTS.md") : "";
    const next = current.includes(start)
        ? current.slice(0, current.indexOf(start)) +
          block +
          current.slice(current.indexOf(end) + end.length)
        : `${current.trimEnd()}${current ? "\n\n" : ""}${block}\n`;
    if (next !== current) {
        write("AGENTS.md", next);
        report.push("Wrote the design pre-flight into AGENTS.md.");
    }

    const claude = existsSync("CLAUDE.md") ? read("CLAUDE.md") : "";
    if (!/@AGENTS\.md|AGENTS\.md/.test(claude)) {
        write("CLAUDE.md", `${claude.trimEnd()}${claude ? "\n\n" : ""}@AGENTS.md\n`);
        report.push("Pointed CLAUDE.md at AGENTS.md.");
    }
}

function wireVite() {
    const configPath = ["vite.config.ts", "vite.config.mts", "vite.config.js"].find(existsSync);
    if (!configPath) return;
    let config = read(configPath);
    if (config.includes("gantryPicks")) return;
    const pluginsAt = config.indexOf("plugins: [");
    if (pluginsAt < 0) {
        report.push(
            `Add gantryPicks() from ./scripts/gantry-vite to the plugins in ${configPath}.`,
        );
        return;
    }
    config = `import { gantryPicks } from "./scripts/gantry-vite";\n${config}`;
    config = config.replace("plugins: [", "plugins: [\n        gantryPicks(),");
    write(configPath, config);
    report.push(
        `Added gantryPicks() to ${configPath}, so SampleBoard picks land in ${designDirectory}/picks.md.`,
    );
}

function wireSamplesRoute() {
    if (!existsSync("src/routes")) return;
    const routePath = "src/routes/samples/direction.tsx";
    if (existsSync(routePath)) return;
    const presets = availablePresets();
    if (presets.length === 0) return;
    const name = (preset: string) =>
        preset.replace(/-(\w)/g, (_, letter: string) => letter.toUpperCase());
    const title = (preset: string) =>
        preset.replace(/-/g, " ").replace(/^\w/, (letter) => letter.toUpperCase());
    write(
        routePath,
        `import { createFileRoute } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { DirectionBoard } from "@/components/ui/direction-board";
${presets.map((preset) => `import ${name(preset)} from "../../design/presets/${preset}/tokens.css?raw";`).join("\n")}

export const Route = createFileRoute("/samples/direction")({ component: DirectionPage });

const directions = [
${presets
    .map(
        (preset, index) => `    {
        id: "${preset}",
        label: "${String.fromCharCode(65 + index)}",
        term: "${title(preset)}",
        explain: "see src/design/presets/${preset}/taste.md",
        tokens: ${name(preset)},
    },`,
    )
    .join("\n")}
];

function DirectionSample() {
    return (
        <div className="flex w-full max-w-72 flex-col gap-4 rounded-xl bg-card p-5 shadow-skeuomorphic ring-1 ring-input ring-inset">
            <h3 className="font-heading text-lg text-foreground">Replace with a real screen</h3>
            <p className="text-sm text-muted-foreground">Use the product's own content so the pick is honest.</p>
            <div className="flex gap-2">
                <Button>Continue</Button>
                <Button variant="outline">Later</Button>
            </div>
        </div>
    );
}

function DirectionPage() {
    return (
        <main className="mx-auto flex w-full max-w-6xl flex-col gap-8 px-4 py-12 md:px-8">
            <DirectionBoard directions={directions} sample={<DirectionSample />} />
        </main>
    );
}
`,
    );
    report.push(`Wrote ${routePath}, the first board of the taste interview.`);
}

mkdirSync(designDirectory, { recursive: true });
installPreset(choosePreset());
wireCss();
wirePackageScripts();
wireAgents();
wireVite();
wireSamplesRoute();

console.log(
    report.length ? report.map((line) => `- ${line}`).join("\n") : "Gantry is already set up.",
);
console.log("\nNext: run `bun run check`, then open /samples/direction and pick a direction.");
