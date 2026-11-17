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
        if (specifier.startsWith("@/components/ui/")) {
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

// Matches the tokens in src/globals.css. Obel Mono (OFL) loads from the Gantry site,
// which serves /fonts/* with CORS open. shadcn cannot write an @font-face rule, and a remote
// @import only works on the first line of the CSS, so the spec tells people to add it there.
const colorNames = [
    "background",
    "foreground",
    "card",
    "card-foreground",
    "popover",
    "popover-foreground",
    "primary",
    "primary-foreground",
    "secondary",
    "secondary-foreground",
    "muted",
    "muted-foreground",
    "accent",
    "accent-foreground",
    "destructive",
    "border",
    "input",
    "ring",
    "thumb",
    "chart-1",
    "chart-2",
    "chart-3",
    "chart-4",
    "chart-5",
    "sidebar",
    "sidebar-foreground",
    "sidebar-primary",
    "sidebar-primary-foreground",
    "sidebar-accent",
    "sidebar-accent-foreground",
    "sidebar-border",
    "sidebar-ring",
];

// The rules item puts Gantry's rules where agents read them: a Claude Code skill and a lint
// script. The skill is generated here from gantryRules, so it matches llms.txt and the lint.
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
        `Gantry is shadcn's API with the Untitled UI look, on Base UI, Tailwind 4 and Motion. The index of every component and its spec is at ${siteUrl}/llms.txt.`,
        "",
        "## Install a component",
        "",
        "```bash",
        `bunx shadcn@latest add ${registryUrl}/<name>.json`,
        "```",
        "",
        "## Rules",
        "",
        ...gantryRules.map((rule) => `- ${rule.text}`),
        "",
        "## Check your work",
        "",
        "Run `bun scripts/gantry-lint.ts` after changing UI code and fix every line it prints. It skips `components/ui`, which holds Gantry's own files. Add `gantry-lint-ignore` in a comment on a line only when the break is deliberate.",
        "",
    ].join("\n"),
);

const rulesItem = {
    name: "rules",
    type: "registry:item",
    title: "Gantry Rules",
    description:
        "Gantry's rules as a Claude Code skill, and a lint script that checks app code against them.",
    files: [
        {
            path: "registry/gantry-lint.ts",
            type: "registry:file",
            target: "~/scripts/gantry-lint.ts",
        },
        { path: skillPath, type: "registry:file", target: "~/.claude/skills/gantry/SKILL.md" },
    ],
};

const themeItem = {
    name: "theme",
    type: "registry:theme",
    title: "Gantry Theme",
    description:
        "Gantry's monochrome tokens, Inter Tight, shadow and animations. Every Gantry component needs it. Obel Mono loads from the site's /fonts/obel-mono/obel-mono.css.",
    dependencies: ["tw-animate-css", "@fontsource-variable/inter-tight"],
    registryDependencies: [`${registryUrl}/rules.json`],
    cssVars: {
        theme: {
            "font-heading": "var(--font-sans)",
            "font-sans": '"Inter Tight Variable", sans-serif',
            "font-mono": '"Obel Mono", ui-monospace, monospace',
            "shadow-skeuomorphic": "inset 0 -2px 0 rgb(0 0 0 / 0.05), 0 1px 2px rgb(0 0 0 / 0.05)",
            ...Object.fromEntries(colorNames.map((color) => [`color-${color}`, `var(--${color})`])),
            "radius-sm": "calc(var(--radius) * 0.6)",
            "radius-md": "calc(var(--radius) * 0.8)",
            "radius-lg": "var(--radius)",
            "radius-xl": "calc(var(--radius) * 1.4)",
            "radius-2xl": "calc(var(--radius) * 1.8)",
            "radius-3xl": "calc(var(--radius) * 2.2)",
            "radius-4xl": "calc(var(--radius) * 2.6)",
            "animate-shimmer": "shimmer 1.6s ease-in-out infinite",
            "animate-calendar-in-left":
                "calendar-in-left 350ms cubic-bezier(0.25, 1, 0.5, 1) forwards",
            "animate-calendar-in-right":
                "calendar-in-right 350ms cubic-bezier(0.25, 1, 0.5, 1) forwards",
            "animate-calendar-out-left":
                "calendar-out-left 350ms cubic-bezier(0.25, 1, 0.5, 1) forwards",
            "animate-calendar-out-right":
                "calendar-out-right 350ms cubic-bezier(0.25, 1, 0.5, 1) forwards",
            "animate-calendar-fade-in":
                "calendar-fade-in 350ms cubic-bezier(0.25, 1, 0.5, 1) forwards",
            "animate-calendar-fade-out":
                "calendar-fade-out 350ms cubic-bezier(0.25, 1, 0.5, 1) forwards",
        },
        light: {
            background: "#f5f5f5",
            foreground: "#171717",
            card: "#fbfbfb",
            "muted-foreground": "#171717b0",
            border: "#1717171f",
            wash: "#1717170d",
            thumb: "#ffffff",
            destructive: "oklch(0.577 0.245 27.325)",
            "card-foreground": "var(--foreground)",
            popover: "var(--card)",
            "popover-foreground": "var(--foreground)",
            primary: "var(--foreground)",
            "primary-foreground": "var(--background)",
            secondary: "var(--wash)",
            "secondary-foreground": "var(--foreground)",
            muted: "var(--wash)",
            accent: "var(--wash)",
            "accent-foreground": "var(--foreground)",
            input: "color-mix(in srgb, var(--foreground) 18%, transparent)",
            ring: "var(--muted-foreground)",
            "chart-1": "oklch(0.87 0 0)",
            "chart-2": "oklch(0.556 0 0)",
            "chart-3": "oklch(0.439 0 0)",
            "chart-4": "oklch(0.371 0 0)",
            "chart-5": "oklch(0.269 0 0)",
            radius: "0.5rem",
            sidebar: "var(--card)",
            "sidebar-foreground": "var(--foreground)",
            "sidebar-primary": "var(--primary)",
            "sidebar-primary-foreground": "var(--primary-foreground)",
            "sidebar-accent": "var(--accent)",
            "sidebar-accent-foreground": "var(--accent-foreground)",
            "sidebar-border": "var(--border)",
            "sidebar-ring": "var(--ring)",
        },
        dark: {
            background: "#111111",
            foreground: "#ececec",
            card: "#1a1a1a",
            "muted-foreground": "#ecececa8",
            border: "#ececec24",
            wash: "#ececec12",
            thumb: "#2f2f2f",
            destructive: "oklch(0.704 0.191 22.216)",
        },
    },
    css: {
        '@import "tw-animate-css"': {},
        '@import "@fontsource-variable/inter-tight"': {},
        "@keyframes shimmer": {
            from: { transform: "translateX(-100%)" },
            to: { transform: "translateX(100%)" },
        },
        "@keyframes calendar-in-left": { from: { transform: "translateX(-100%)" } },
        "@keyframes calendar-in-right": { from: { transform: "translateX(100%)" } },
        "@keyframes calendar-out-left": { to: { transform: "translateX(-100%)" } },
        "@keyframes calendar-out-right": { to: { transform: "translateX(100%)" } },
        "@keyframes calendar-fade-in": { from: { opacity: "0" } },
        "@keyframes calendar-fade-out": { to: { opacity: "0" } },
        "@layer base": {
            "*": { "@apply border-border outline-ring/50": {} },
            body: {
                "@apply bg-background text-foreground antialiased": {},
                "font-weight": "500",
                "letter-spacing": "0.006em",
            },
            'button:not(:disabled), [role="button"]:not(:disabled)': { cursor: "pointer" },
            html: { "@apply font-sans": {} },
        },
    },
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
    items: [themeItem, rulesItem, ...componentItems],
};

writeFileSync("registry.json", `${JSON.stringify(registry, null, 4)}\n`);
console.log(`Wrote registry.json with ${registry.items.length} items against ${registryUrl}.`);
