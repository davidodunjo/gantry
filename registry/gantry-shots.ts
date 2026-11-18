import { existsSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const baseUrl = process.env.GANTRY_URL ?? "http://localhost:5173";
const designDirectory = existsSync("src/design") ? "src/design" : "design";
const outputDirectory = join(designDirectory, "shots");
const viewports = [
    { name: "desktop", width: 1280, height: 900 },
    { name: "phone", width: 375, height: 812 },
] as const;
const schemes = ["light", "dark"] as const;

type Page = {
    goto: (url: string, options?: object) => Promise<unknown>;
    $$eval: <T>(selector: string, run: (elements: Element[]) => T) => Promise<T>;
    setViewportSize: (size: { width: number; height: number }) => Promise<void>;
    emulateMedia: (options: object) => Promise<void>;
    evaluate: <T, A>(run: (argument: A) => T, argument?: A) => Promise<T>;
    waitForTimeout: (milliseconds: number) => Promise<void>;
    screenshot: (options: object) => Promise<unknown>;
};
type Playwright = {
    chromium: {
        launch: () => Promise<{ newPage: () => Promise<Page>; close: () => Promise<void> }>;
    };
};

const playwrightModule = "playwright";

async function loadPlaywright(): Promise<Playwright> {
    try {
        return (await import(playwrightModule)) as Playwright;
    } catch {
        console.log(
            "Screenshots need Playwright. Run `bun add -d playwright && bunx playwright install chromium`, then try again.",
        );
        process.exit(1);
    }
}

const { chromium } = await loadPlaywright();
const browser = await chromium.launch();
const page = await browser.newPage();

try {
    await page.goto(`${baseUrl}/samples`, { waitUntil: "networkidle" });
} catch {
    console.log(`Nothing answered at ${baseUrl}/samples. Start the dev server or set GANTRY_URL.`);
    await browser.close();
    process.exit(1);
}

const paths = new Set<string>(["/samples"]);
for (const href of await page.$$eval("a[href^='/samples']", (links) =>
    links.map((link) => link.getAttribute("href") ?? ""),
)) {
    paths.add(href.split("#")[0]);
}

mkdirSync(outputDirectory, { recursive: true });
const written: string[] = [];

for (const path of paths) {
    for (const viewport of viewports) {
        for (const scheme of schemes) {
            await page.setViewportSize({ width: viewport.width, height: viewport.height });
            await page.emulateMedia({ colorScheme: scheme, reducedMotion: "reduce" });
            await page.goto(`${baseUrl}${path}`, { waitUntil: "networkidle" });
            await page.evaluate((isDark: boolean) => {
                document.documentElement.classList.toggle("dark", isDark);
            }, scheme === "dark");
            await page.waitForTimeout(400);
            const overflow = await page.evaluate(
                () => document.documentElement.scrollWidth > window.innerWidth + 1,
            );
            if (overflow)
                console.log(`${path} scrolls sideways at ${viewport.width}px (${scheme}).`);
            const name = `${path.replace(/^\//, "").replaceAll("/", "_") || "index"}.${viewport.name}.${scheme}.png`;
            const file = join(outputDirectory, name);
            await page.screenshot({ path: file, fullPage: true });
            written.push(file);
        }
    }
}

await browser.close();
console.log(
    `Wrote ${written.length} screenshots to ${outputDirectory}. Review each against taste.md before calling UI done.`,
);
