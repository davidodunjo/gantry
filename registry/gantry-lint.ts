// Gantry's rules, and a lint that flags code breaking them.
// Run it with `bun scripts/gantry-lint.ts [paths...]` (default: src). It prints one line per
// problem as `file:line: rule: message` and exits 1 when it finds any.
// Gantry's own build reads `gantryRules` from this file for llms.txt and the gantry skill,
// so this list is the single source of the rules.

import { readdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";

type GantryRule = { id: string; text: string; pattern?: RegExp };

const paletteHues =
    "slate|gray|zinc|neutral|stone|red|orange|amber|yellow|lime|green|emerald|teal|cyan|sky|blue|indigo|violet|purple|fuchsia|pink|rose";
const colorUtilities =
    "bg|text|border|ring|outline|fill|stroke|from|via|to|shadow|divide|decoration|caret|accent";

export const gantryRules: GantryRule[] = [
    {
        id: "icons",
        text: "Icons come only from `@untitledui/icons`. Never use `lucide-react`.",
        pattern: /from\s+["']lucide-react["']/,
    },
    {
        id: "font-weight",
        text: "Never use `font-semibold` or `font-bold`. Use `font-medium`.",
        pattern: /\bfont-(semibold|bold)\b/,
    },
    {
        id: "sizes",
        text: "`sm` does not exist. The smallest standard size is `default`, then `md`, `lg`, `xl`, `2xl` and `3xl`, but each component has its own set (Button adds `xs` and `icon-*` sizes), so take sizes from the component's spec.",
        pattern: /\bsize=\{?["']sm["']\}?/,
    },
    {
        id: "base-ui",
        text: "Base UI, not Radix: use `render` instead of `asChild`, and `data-checked`, `data-disabled` and `data-open` instead of `data-[state=...]`.",
        pattern: /\basChild\b|data-\[state=/,
    },
    {
        id: "tokens",
        text: "Use theme tokens such as `bg-card`, `text-muted-foreground` and `ring-input`. Never hard-code colours. The theme is monochrome, so there are no success or warning colours.",
        pattern: new RegExp(
            `\\b(${colorUtilities})-((${paletteHues})-\\d{2,3}|white|black)\\b|\\b(${colorUtilities})-\\[(#|rgb|hsl|oklch)`,
        ),
    },
    {
        id: "specs",
        text: "Read a component's spec at `https://gantry.ronaodunjo.workers.dev/components/<name>.md` before using it.",
    },
];

const sourceExtensions = /\.(tsx|ts|jsx|js)$/;
const skippedDirectories = new Set(["node_modules", "dist", "build", ".git", ".next"]);

// Installed Gantry components live in components/ui and break these rules on purpose
// (an overlay scrim, highlight bevels), so the lint checks app code only.
const isGantryComponent = (path: string) => /(^|[\\/])components[\\/]ui([\\/]|$)/.test(path);

function listFiles(path: string): string[] {
    if (isGantryComponent(path)) return [];
    if (!statSync(path).isDirectory()) return sourceExtensions.test(path) ? [path] : [];
    return readdirSync(path)
        .filter((entry) => !skippedDirectories.has(entry))
        .flatMap((entry) => listFiles(join(path, entry)));
}

export function lintFiles(paths: string[]) {
    const problems: string[] = [];
    const checkedRules = gantryRules.filter((rule) => rule.pattern);

    for (const file of paths.flatMap(listFiles)) {
        const lines = readFileSync(file, "utf8").split(/\r?\n/);
        lines.forEach((line, index) => {
            if (line.includes("gantry-lint-ignore")) return;
            for (const rule of checkedRules) {
                if (rule.pattern!.test(line)) {
                    problems.push(
                        `${file.replaceAll("\\", "/")}:${index + 1}: ${rule.id}: ${rule.text}`,
                    );
                }
            }
        });
    }

    return problems;
}

if (import.meta.main) {
    const paths = process.argv.slice(2);
    const problems = lintFiles(paths.length > 0 ? paths : ["src"]);
    if (problems.length > 0) {
        console.log(problems.join("\n"));
        console.log(
            `\n${problems.length} Gantry rule ${problems.length === 1 ? "break" : "breaks"}.`,
        );
        process.exit(1);
    }
    console.log("No Gantry rule breaks.");
}
