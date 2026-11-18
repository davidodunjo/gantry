import { existsSync, readFileSync } from "node:fs";
import { resolve } from "node:path";
import { pathToFileURL } from "node:url";

type Rgba = [number, number, number, number];
type Pair = { text: string; surface: string; under?: string; minimum: number };

export const contrastPairs: Pair[] = [
    { text: "foreground", surface: "background", minimum: 7 },
    { text: "foreground", surface: "card", minimum: 7 },
    { text: "card-foreground", surface: "card", minimum: 7 },
    { text: "popover-foreground", surface: "popover", minimum: 7 },
    { text: "muted-foreground", surface: "background", minimum: 4.5 },
    { text: "muted-foreground", surface: "card", minimum: 4.5 },
    { text: "muted-foreground", surface: "secondary", under: "card", minimum: 4.5 },
    { text: "secondary-foreground", surface: "secondary", under: "card", minimum: 4.5 },
    { text: "accent-foreground", surface: "accent", under: "card", minimum: 4.5 },
    { text: "accent-foreground", surface: "card-hover", minimum: 4.5 },
    { text: "primary-foreground", surface: "primary", minimum: 4.5 },
    { text: "destructive", surface: "card", minimum: 3 },
    { text: "destructive-foreground", surface: "destructive-solid", minimum: 4.5 },
];

function readBlocks(css: string) {
    const blocks: Record<string, Record<string, string>> = { root: {}, dark: {} };
    for (const match of css.matchAll(/(^|\n)\s*(:root|\.dark)\s*\{([^}]*)\}/g)) {
        const target = match[2] === ":root" ? blocks.root : blocks.dark;
        for (const declaration of match[3].matchAll(/--([\w-]+)\s*:\s*([^;]+);/g)) {
            target[declaration[1]] = declaration[2].trim();
        }
    }
    return blocks;
}

function splitArguments(value: string) {
    const parts: string[] = [];
    let depth = 0;
    let current = "";
    for (const character of value) {
        if (character === "(") depth++;
        if (character === ")") depth--;
        if (character === "," && depth === 0) {
            parts.push(current.trim());
            current = "";
        } else current += character;
    }
    parts.push(current.trim());
    return parts;
}

function oklchToRgb(l: number, c: number, h: number): [number, number, number] {
    const a = c * Math.cos((h * Math.PI) / 180);
    const b = c * Math.sin((h * Math.PI) / 180);
    const l1 = (l + 0.3963377774 * a + 0.2158037573 * b) ** 3;
    const m1 = (l - 0.1055613458 * a - 0.0638541728 * b) ** 3;
    const s1 = (l - 0.0894841775 * a - 1.291485548 * b) ** 3;
    const linear = [
        4.0767416621 * l1 - 3.3077115913 * m1 + 0.2309699292 * s1,
        -1.2684380046 * l1 + 2.6097574011 * m1 - 0.3413193965 * s1,
        -0.0041960863 * l1 - 0.7034186147 * m1 + 1.707614701 * s1,
    ];
    return linear.map((channel) => {
        const clamped = Math.min(1, Math.max(0, channel));
        const encoded =
            clamped <= 0.0031308 ? 12.92 * clamped : 1.055 * clamped ** (1 / 2.4) - 0.055;
        return encoded * 255;
    }) as [number, number, number];
}

function parseAlpha(value: string | undefined) {
    if (!value) return 1;
    return value.endsWith("%") ? parseFloat(value) / 100 : parseFloat(value);
}

export function resolveColor(value: string, variables: Record<string, string>, depth = 0): Rgba {
    if (depth > 20) throw new Error(`Token cycle at ${value}`);
    const trimmed = value.trim();
    const reference = trimmed.match(/^var\(--([\w-]+)\)$/);
    if (reference) {
        const next = variables[reference[1]];
        if (!next) throw new Error(`Missing token --${reference[1]}`);
        return resolveColor(next, variables, depth + 1);
    }
    if (trimmed === "transparent") return [0, 0, 0, 0];
    if (trimmed === "currentColor") throw new Error("currentColor has no fixed value");
    const hex = trimmed.match(/^#([0-9a-f]{3,8})$/i);
    if (hex) {
        let digits = hex[1];
        if (digits.length <= 4) digits = [...digits].map((digit) => digit + digit).join("");
        const channels = digits.match(/../g)!.map((pair) => parseInt(pair, 16));
        return [
            channels[0],
            channels[1],
            channels[2],
            channels.length === 4 ? channels[3] / 255 : 1,
        ];
    }
    const rgb = trimmed.match(
        /^rgba?\(\s*([\d.]+)[\s,]+([\d.]+)[\s,]+([\d.]+)\s*(?:[/,]\s*([\d.]+%?))?\s*\)$/,
    );
    if (rgb) return [Number(rgb[1]), Number(rgb[2]), Number(rgb[3]), parseAlpha(rgb[4])];
    const oklch = trimmed.match(
        /^oklch\(\s*([\d.]+%?)\s+([\d.]+)\s+([\d.]+)\s*(?:\/\s*([\d.]+%?))?\s*\)$/,
    );
    if (oklch) {
        const lightness = oklch[1].endsWith("%") ? parseFloat(oklch[1]) / 100 : Number(oklch[1]);
        return [...oklchToRgb(lightness, Number(oklch[2]), Number(oklch[3])), parseAlpha(oklch[4])];
    }
    const mix = trimmed.match(/^color-mix\(\s*in srgb\s*,(.*)\)$/s);
    if (mix) {
        const [first, second] = splitArguments(mix[1]).map((part) => {
            const weighted = part.match(/^(.*?)\s+([\d.]+)%$/);
            return weighted
                ? { color: weighted[1], weight: Number(weighted[2]) / 100 }
                : { color: part, weight: undefined as number | undefined };
        });
        const firstWeight = first.weight ?? (second.weight !== undefined ? 1 - second.weight : 0.5);
        const a = resolveColor(first.color, variables, depth + 1);
        const b = resolveColor(second.color, variables, depth + 1);
        const alpha = a[3] * firstWeight + b[3] * (1 - firstWeight);
        if (alpha === 0) return [0, 0, 0, 0];
        const channel = (index: number) =>
            (a[index] * a[3] * firstWeight + b[index] * b[3] * (1 - firstWeight)) / alpha;
        return [channel(0), channel(1), channel(2), alpha];
    }
    throw new Error(`Cannot read colour "${trimmed}"`);
}

function composite(top: Rgba, bottom: Rgba): Rgba {
    const alpha = top[3] + bottom[3] * (1 - top[3]);
    const channel = (index: number) =>
        (top[index] * top[3] + bottom[index] * bottom[3] * (1 - top[3])) / alpha;
    return [channel(0), channel(1), channel(2), alpha];
}

function luminance([red, green, blue]: Rgba) {
    const linear = [red, green, blue].map((channel) => {
        const value = channel / 255;
        return value <= 0.04045 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4;
    });
    return 0.2126 * linear[0] + 0.7152 * linear[1] + 0.0722 * linear[2];
}

export function contrastRatio(a: Rgba, b: Rgba) {
    const [lighter, darker] = [luminance(a), luminance(b)].sort((x, y) => y - x);
    return (lighter + 0.05) / (darker + 0.05);
}

export function checkContrast(tokensPath = "src/design/tokens.css") {
    if (!existsSync(tokensPath)) return [`${tokensPath} is missing. Run gantry-init.`];
    const blocks = readBlocks(readFileSync(tokensPath, "utf8"));
    const problems: string[] = [];

    for (const [mode, variables] of [
        ["light", blocks.root],
        ["dark", { ...blocks.root, ...blocks.dark }],
    ] as const) {
        const page = resolveColor("var(--background)", variables);
        for (const pair of contrastPairs) {
            if (!variables[pair.text] || !variables[pair.surface]) continue;
            try {
                const base = pair.under
                    ? composite(resolveColor(`var(--${pair.under})`, variables), page)
                    : page;
                const surface = composite(resolveColor(`var(--${pair.surface})`, variables), base);
                const text = composite(resolveColor(`var(--${pair.text})`, variables), surface);
                const ratio = contrastRatio(text, surface);
                if (ratio < pair.minimum) {
                    problems.push(
                        `${tokensPath}: contrast (${mode}): --${pair.text} on --${pair.surface} is ${ratio.toFixed(2)}:1, needs ${pair.minimum}:1. Darken or lighten one of them; text people cannot read is not calm, it is broken.`,
                    );
                }
            } catch (error) {
                problems.push(`${tokensPath}: contrast (${mode}): ${(error as Error).message}`);
            }
        }
    }
    return problems;
}

export async function checkMotionSync(designDirectory: string) {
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

if (import.meta.main) {
    const problems = checkContrast(process.argv[2]);
    if (problems.length > 0) {
        console.log(problems.join("\n"));
        process.exit(1);
    }
    console.log("Token contrast passes in light and dark.");
}
