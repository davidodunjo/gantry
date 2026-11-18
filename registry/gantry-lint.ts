import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import { join, resolve } from "node:path";
import { pathToFileURL } from "node:url";

export type GantryRule = {
    id: string;
    text: string;
    pattern?: RegExp;
    scope?: "app" | "components";
    check?: (source: string) => { line: number; detail?: string }[];
};

const paletteHues =
    "slate|gray|zinc|neutral|stone|red|orange|amber|yellow|lime|green|emerald|teal|cyan|sky|blue|indigo|violet|purple|fuchsia|pink|rose";
const colorUtilities =
    "bg|text|border|ring|outline|fill|stroke|from|via|to|shadow|divide|decoration|caret|accent";
const durationTokens = "feedback, quick, base, moderate, slow, slower, slowest";
const easeTokens = "feedback, standard, move, enter, leave, glide, sheet, settle, exit";
const styleUtilities = "bg|text|ring|border|shadow|font|tracking|leading|fill|stroke";
const layoutTextValues = new Set([
    "left",
    "right",
    "center",
    "start",
    "end",
    "justify",
    "wrap",
    "nowrap",
    "balance",
    "pretty",
    "ellipsis",
    "clip",
    "current",
    "inherit",
]);

function lineOf(source: string, index: number) {
    return source.slice(0, index).split("\n").length;
}

function gantryComponentNames(source: string) {
    const names = new Set<string>();
    for (const match of source.matchAll(
        /import\s*\{([^}]*)\}\s*from\s*["'][^"']*components\/ui\/[^"']+["']/g,
    )) {
        for (const part of match[1].split(",")) {
            const name = part
                .replace(/\btype\b/, "")
                .split(/\s+as\s+/)
                .pop()
                ?.trim();
            if (name && /^[A-Z]/.test(name)) names.add(name);
        }
    }
    return names;
}

const unstyledPrimitives = new Set([
    "Motion",
    "MotionPresence",
    "MotionLayoutGroup",
    "SampleBoard",
]);
const proseLine =
    /^\s*(explain|term|description|label|title|question|text|caption|summary)\s*:\s*["'`]/;

function findRestyles(source: string) {
    const names = gantryComponentNames(source);
    for (const name of unstyledPrimitives) names.delete(name);
    if (names.size === 0) return [];
    const found: { line: number; detail?: string }[] = [];
    const tagPattern =
        /<([A-Z][A-Za-z0-9]*)\b((?:[^>{]|\{[^}]*\})*?)\bclassName=(?:"([^"]*)"|\{\s*cn\(\s*"([^"]*)"|\{\s*"([^"]*)"\s*\}|\{`([^`]*)`\})/g;
    for (const match of source.matchAll(tagPattern)) {
        const [, name] = match;
        if (!names.has(name)) continue;
        const classes = (match[3] ?? match[4] ?? match[5] ?? match[6] ?? "").split(/\s+/);
        const styled = classes.filter((utility) => {
            const base = utility.split(":").pop() ?? "";
            const parts = base.match(new RegExp(`^-?(${styleUtilities})-(.+)$`));
            if (!parts) return false;
            if (parts[1] === "text" && layoutTextValues.has(parts[2])) return false;
            return true;
        });
        if (styled.length > 0) {
            found.push({
                line: lineOf(source, match.index ?? 0),
                detail: `<${name} className="${styled.join(" ")}">`,
            });
        }
    }
    return found;
}

export const gantryRules: GantryRule[] = [
    {
        id: "icons",
        text: "Icons come only from `@untitledui/icons`. Never use `lucide-react`.",
        pattern: /from\s+["']lucide-react["']/,
    },
    {
        id: "font-weight",
        text: "Never use `font-semibold` or `font-bold`. Use `font-medium`. Gantry reads as calm, and heavy weights shout.",
        pattern: /\bfont-(semibold|bold|extrabold|black)\b/,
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
        text: "Raw colour. Use a token from `src/design/tokens.css`: `bg-card`, `bg-card-hover`, `bg-secondary`, `text-muted-foreground`, `ring-input`, `bg-scrim`. Tokens keep light, dark and every preset in step, and the contrast check only sees tokens.",
        pattern: new RegExp(
            `\\b(${colorUtilities})-((${paletteHues})-\\d{2,3}|white|black)\\b|\\b(${colorUtilities})-\\[(#|rgb|hsl|oklch|color-mix)|["'\\s:(]#(?=[0-9a-fA-F]*\\d)([0-9a-fA-F]{3,4}|[0-9a-fA-F]{6}|[0-9a-fA-F]{8})\\b`,
        ),
    },
    {
        id: "raw-motion",
        text: 'Raw motion. Use `<Motion preset="enter|pop|fade|reveal|reveal-item|stream|press">`, `MotionPresence` or `useMotionTransition(name)` from `@/components/ui/motion`. Presets live in `src/design/motion.ts`, respect reduced motion and keep timing the same everywhere. Add a preset there if none fits.',
        pattern:
            /from\s+["'](motion\/react|framer-motion|motion)["']|\btransition=\{\{|\bwhileTap=\{\{|\bwhileHover=\{\{/,
    },
    {
        id: "raw-timing",
        text: `Raw timing. Use duration tokens (\`duration-\` ${durationTokens}) and easing tokens (\`ease-\` ${easeTokens}). One timing scale makes the app feel like one thing.`,
        pattern: /\b(duration|delay)-(\d+|\[)|\bease-(linear|in|out|in-out|\[)(?![\w-])/,
    },
    {
        id: "raw-elements",
        text: "Raw element. Use Gantry's `<Button>`, `<Input>`, `<Textarea>`, `<Select>` or `<NativeSelect>`, `<Checkbox>`, `<Switch>`. For sound use `playSound(name)` from `@/components/ui/sound`. Primitives carry press depth, focus rings, hit areas and states you would otherwise forget.",
        pattern: /<(button|input|textarea|select|audio|video)\b|new\s+Audio\(|new\s+AudioContext\(/,
    },
    {
        id: "arbitrary-values",
        text: "Arbitrary value. Use the scale: spacing (`p-3`, `gap-2`), type (`text-sm`, `text-base`), radius (`rounded-lg`), sizes (`size-9`). Layout calculations such as `w-[calc(...)]` and `grid-cols-[...]` are fine. Off-scale values are how drift starts.",
        pattern:
            /(?<![\w-])(?!grid-|col-|row-|w-|max-w-|min-w-|basis-|translate-|inset-|top-|left-|right-|bottom-|start-|end-|z-|aspect-|h-\[calc|max-h-|min-h-\[calc)-?[a-z]+(?:-[a-z]+)*-\[-?\d[^\]]*\]/,
    },
    {
        id: "inline-style",
        text: "Inline colour or timing in `style`. Use token classes instead, so presets and dark mode can change them.",
        pattern:
            /style=\{\{[^}]*\b(color|background|backgroundColor|borderColor|transition|animation)\s*:/,
    },
    {
        id: "restyle",
        text: "Restyled Gantry component. Pick a `variant` or `size` instead of overriding colour, type, borders or shadow with `className`. Layout and sizing classes (margin, width, height, padding, flex, grid, position, radius) are fine. If no variant fits, add one to the component so every screen gets it.",
        check: findRestyles,
    },
    {
        id: "component-tokens",
        scope: "components",
        text: "Gantry components use tokens only: no `color-mix`, palette colours, numeric durations, raw easings or arbitrary scales. Add the value to `src/design/tokens.css` and map it in `globals.css`.",
        pattern:
            /color-mix\(in_srgb,var|\b(bg|text|border|ring)-(neutral|zinc|gray|stone|slate)-\d|\bduration-\d+\b(?![.\d])|\bease-(linear|in|out|in-out|\[)(?![\w-])|scale-\[0\./,
    },
    {
        id: "specs",
        text: "Read a component's spec at `https://gantry.ronaodunjo.workers.dev/components/<name>.md` before using it, and `src/design/rules.md` for this project's rules.",
    },
];

const sourceExtensions = /\.(tsx|ts|jsx|js)$/;
const skippedDirectories = new Set(["node_modules", "dist", "build", ".git", ".next", "vendor"]);
const skippedFiles = /(routeTree\.gen\.ts|\.d\.ts)$/;
const exceptionPattern = /design-exception:\s*\S/;

const isGantryComponent = (path: string) => /(^|[\\/])components[\\/]ui([\\/]|$)/.test(path);
const isDesignFolder = (path: string) => /(^|[\\/])design([\\/]|$)/.test(path);

function listFiles(path: string, scope: "app" | "components"): string[] {
    if (!existsSync(path)) return [];
    if (scope === "app" && (isGantryComponent(path) || isDesignFolder(path))) return [];
    if (!statSync(path).isDirectory()) {
        return sourceExtensions.test(path) && !skippedFiles.test(path) ? [path] : [];
    }
    return readdirSync(path)
        .filter((entry) => !skippedDirectories.has(entry))
        .flatMap((entry) => listFiles(join(path, entry), scope));
}

async function loadProjectRules(): Promise<GantryRule[]> {
    for (const candidate of ["src/design/lint-rules.ts", "design/lint-rules.ts"]) {
        if (existsSync(candidate)) {
            const module = await import(pathToFileURL(resolve(candidate)).href);
            return (module.projectRules ?? module.default ?? []) as GantryRule[];
        }
    }
    return [];
}

export type LintResult = { problems: string[]; exceptions: string[] };

export async function lintFiles(
    paths: string[],
    scope: "app" | "components" = "app",
): Promise<LintResult> {
    const rules = [...gantryRules, ...(await loadProjectRules())].filter(
        (rule) => (rule.scope ?? "app") === scope && (rule.pattern || rule.check),
    );
    const problems: string[] = [];
    const exceptions: string[] = [];

    for (const file of paths.flatMap((path) => listFiles(path, scope))) {
        const source = readFileSync(file, "utf8").replace(/\r\n/g, "\n");
        const lines = source.split("\n");
        const name = file.replaceAll("\\", "/");
        const isExcepted = (line: number) =>
            exceptionPattern.test(lines[line - 1] ?? "") ||
            exceptionPattern.test(lines[line - 2] ?? "");
        const report = (line: number, rule: GantryRule, detail?: string) => {
            if (isExcepted(line)) {
                exceptions.push(`${name}:${line}: ${rule.id}`);
                return;
            }
            problems.push(`${name}:${line}: ${rule.id}: ${detail ? `${detail} ` : ""}${rule.text}`);
        };

        for (const rule of rules) {
            if (rule.check) {
                for (const hit of rule.check(source)) report(hit.line, rule, hit.detail);
                continue;
            }
            lines.forEach((line, index) => {
                if (proseLine.test(line)) return;
                if (rule.pattern!.test(line)) report(index + 1, rule);
            });
        }
    }

    return { problems, exceptions };
}

if (import.meta.main) {
    const args = process.argv.slice(2);
    const scope = args.includes("--components") ? "components" : "app";
    const paths = args.filter((arg) => !arg.startsWith("--"));
    const defaultPaths = scope === "components" ? ["src/components/ui"] : ["src"];
    const { problems, exceptions } = await lintFiles(
        paths.length > 0 ? paths : defaultPaths,
        scope,
    );
    if (problems.length > 0) console.log(problems.join("\n"));
    const exceptionNote = `${exceptions.length} design ${exceptions.length === 1 ? "exception" : "exceptions"}`;
    if (problems.length > 0) {
        console.log(
            `\n${problems.length} Gantry rule ${problems.length === 1 ? "break" : "breaks"}, ${exceptionNote}.`,
        );
        process.exit(1);
    }
    console.log(`No Gantry rule breaks (${scope}), ${exceptionNote}.`);
}
