// Writes registry.json from src/components/ui, then `shadcn build` turns it into public/r/*.json.
// Every component depends on the `theme` item, which carries Gantry's tokens.
// Set SITE_URL to build against another host, such as http://localhost:3000.

import { readdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { gantryRules } from "../registry/gantry-lint";

const siteUrl = process.env.SITE_URL ?? "https://gantry.ronaodunjo.workers.dev";
const registryUrl = `${siteUrl}/r`;
const uiDirectory = "src/components/ui";
const specDirectory = "public/components";

// Packages every app already has, or that shadcn init installs.
const providedPackages = new Set(["react", "react-dom"]);

function packageName(specifier: string) {
    const parts = specifier.split("/");
    return specifier.startsWith("@") ? parts.slice(0, 2).join("/") : parts[0];
}

function readImports(source: string) {
    const specifiers = [...source.matchAll(/(?:from|import)\s+"([^"]+)"/g)].map(
        (match) => match[1],
    );
    const dependencies = new Set<string>();
    const registryDependencies = new Set<string>();

    for (const specifier of specifiers) {
        if (specifier.startsWith("@/design/")) {
            registryDependencies.add(`${registryUrl}/theme.json`);
        } else if (specifier.startsWith("@/components/ui/")) {
            registryDependencies.add(`${registryUrl}/${specifier.split("/").pop()}.json`);
        } else if (specifier.startsWith("@/") || specifier.startsWith(".")) {
            throw new Error(
                `Unsupported local import "${specifier}". Add it to the registry by hand.`,
            );
        } else if (!providedPackages.has(packageName(specifier))) {
            dependencies.add(packageName(specifier));
        }
    }

    return {
        dependencies: [...dependencies].sort(),
        registryDependencies: [...registryDependencies].sort(),
    };
}

function readDescription(name: string) {
    try {
        const spec = readFileSync(join(specDirectory, `${name}.md`), "utf8");
        return spec.match(/^description:\s*(.+)$/m)?.[1].trim();
    } catch {
        return undefined;
    }
}

function titleCase(name: string) {
    return name
        .split("-")
        .map((word) => word[0].toUpperCase() + word.slice(1))
        .join(" ");
}

const skillPath = "registry/gantry-skill.md";
writeFileSync(
    skillPath,
    [
        "---",
        "name: gantry",
        "description: Use when building UI with Gantry components (files in components/ui installed from gantry.ronaodunjo.workers.dev). Covers installing components, Gantry's rules and how to check them.",
        "---",
        "",
        "# Gantry",
        "",
        `Gantry is shadcn's API with the Untitled UI look, on Base UI, Tailwind 4 and Motion. The index of every component and its spec is at ${siteUrl}/llms.txt. This project's values live in \`src/design\`: \`tokens.css\`, \`motion.ts\`, \`sound.ts\`, \`rules.md\` and \`taste.md\`.`,
        "",
        "## Install a component",
        "",
        "```bash",
        `bunx shadcn@latest add ${registryUrl}/<name>.json`,
        "```",
        "",
        "Never pass `--overwrite` when adding components, because it would replace this project's design values in `src/design` with Gantry's defaults.",
        "",
        "## Rules",
        "",
        ...gantryRules
            .filter((rule) => (rule.scope ?? "app") === "app")
            .map((rule) => `- ${rule.text}`),
        "",
        "## Check your work",
        "",
        "Run `bun run check` after changing UI code and fix every line it prints: lint, token contrast, motion sync and types. It skips `components/ui` and `src/design`. Mark a deliberate break with `// design-exception: <reason>` on or above the line; exceptions are counted.",
        "",
    ].join("\n"),
);

const designFiles = ["tokens.css", "motion.ts", "sound.ts"];
const presetNames = readdirSync("registry/presets").sort();

const rulesItem = {
    name: "rules",
    type: "registry:item",
    title: "Gantry Rules",
    description:
        "Gantry's lint, token checks, screenshot script, pick plugin, init script, the design pre-flight and the taste skills.",
    files: [
        ...[
            "gantry-lint",
            "gantry-tokens",
            "gantry-check",
            "gantry-shots",
            "gantry-vite",
            "gantry-init",
        ].map((name) => ({
            path: `registry/${name}.ts`,
            type: "registry:file",
            target: `~/scripts/${name}.ts`,
        })),
        {
            path: "registry/agents-design.md",
            type: "registry:file",
            target: "~/scripts/gantry-agents.md",
        },
        {
            path: "registry/rules-template.md",
            type: "registry:file",
            target: "~/src/design/rules.md",
        },
        {
            path: "registry/lint-rules-template.ts",
            type: "registry:file",
            target: "~/src/design/lint-rules.ts",
        },
        { path: skillPath, type: "registry:file", target: "~/.claude/skills/gantry/SKILL.md" },
        ...["interviewing-taste", "encoding-taste"].map((name) => ({
            path: `registry/skills/${name}/SKILL.md`,
            type: "registry:file",
            target: `~/.claude/skills/${name}/SKILL.md`,
        })),
    ],
};

const themeItem = {
    name: "theme",
    type: "registry:item",
    title: "Gantry Theme",
    description:
        "Gantry's token contract (src/gantry.css) and default design values (src/design). Every Gantry component needs it. Obel Mono loads from the site's /fonts/obel-mono/obel-mono.css.",
    dependencies: ["tw-animate-css", "@fontsource-variable/inter-tight", "motion"],
    registryDependencies: [`${registryUrl}/rules.json`],
    files: [
        { path: "src/gantry.css", type: "registry:file", target: "~/src/gantry.css" },
        ...designFiles.map((file) => ({
            path: `src/design/${file}`,
            type: "registry:file",
            target: `~/src/design/${file}`,
        })),
    ],
    css: {
        '@import "tw-animate-css"': {},
        '@import "@fontsource-variable/inter-tight"': {},
        '@import "./design/tokens.css"': {},
        '@import "./gantry.css"': {},
    },
};

const presetsItem = {
    name: "presets",
    type: "registry:item",
    title: "Gantry Presets",
    description: `Every Gantry direction (${presetNames.join(", ")}) in src/design/presets, for DirectionBoard and gantry-init.`,
    files: presetNames.flatMap((preset) =>
        [...designFiles, "taste.md"].map((file) => ({
            path:
                preset === "soft-modern" && file !== "taste.md"
                    ? `src/design/${file}`
                    : `registry/presets/${preset}/${file}`,
            type: "registry:file",
            target: `~/src/design/presets/${preset}/${file}`,
        })),
    ),
};

const initItem = {
    name: "init",
    type: "registry:item",
    title: "Gantry Init",
    description:
        "Everything a project needs to keep its taste on disk: theme, rules, presets, Motion, sound, SampleBoard and DirectionBoard. Run `bun scripts/gantry-init.ts --preset <name>` after installing.",
    registryDependencies: [
        "theme",
        "rules",
        "presets",
        "motion",
        "sound",
        "sample-board",
        "direction-board",
    ].map((name) => `${registryUrl}/${name}.json`),
};

const componentItems = readdirSync(uiDirectory)
    .filter((file) => /\.tsx?$/.test(file))
    .sort()
    .map((file) => {
        const name = file.replace(/\.tsx?$/, "");
        const path = join(uiDirectory, file).replaceAll("\\", "/");
        const { dependencies, registryDependencies } = readImports(readFileSync(path, "utf8"));

        // list-item.ts is a plain module, but components import it from the ui folder, so it ships as ui too.
        return {
            name,
            type: "registry:ui",
            title: titleCase(name),
            description: readDescription(name),
            dependencies,
            registryDependencies: [`${registryUrl}/theme.json`, ...registryDependencies],
            files: [{ path, type: "registry:ui" }],
        };
    });

const registry = {
    $schema: "https://ui.shadcn.com/schema/registry.json",
    name: "gantry",
    homepage: "https://gantry.ronaodunjo.workers.dev",
    items: [themeItem, rulesItem, presetsItem, initItem, ...componentItems],
};

writeFileSync("registry.json", `${JSON.stringify(registry, null, 4)}\n`);
console.log(`Wrote registry.json with ${registry.items.length} items against ${registryUrl}.`);
