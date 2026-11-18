import { spawnSync } from "node:child_process";
import {
    cpSync,
    existsSync,
    mkdirSync,
    mkdtempSync,
    readFileSync,
    rmSync,
    writeFileSync,
} from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";

const gantry = resolve(".");
const project = mkdtempSync(join(tmpdir(), "gantry-init-"));
const failures: string[] = [];

function file(path: string, content: string) {
    mkdirSync(join(project, path, ".."), { recursive: true });
    writeFileSync(join(project, path), content);
}

function expect(label: string, condition: boolean) {
    if (!condition) failures.push(label);
}

file("package.json", JSON.stringify({ name: "fixture", scripts: { dev: "vite" } }, null, 4));
file("components.json", JSON.stringify({ tailwind: { css: "src/index.css" } }));
file(
    "src/index.css",
    `@import "tailwindcss";\n@import "tw-animate-css";\n\n@custom-variant dark (&:is(.dark *));\n\n@theme inline {\n    --color-background: var(--background);\n}\n\n:root {\n    --background: oklch(1 0 0);\n}\n\n.dark {\n    --background: oklch(0.145 0 0);\n}\n\n@layer base {\n    body {\n        @apply bg-background text-foreground;\n    }\n}\n`,
);
file(
    "vite.config.ts",
    `import { defineConfig } from "vite";\n\nexport default defineConfig({\n    plugins: [\n        react(),\n    ],\n});\n`,
);
file("AGENTS.md", "# Fixture\n\nExisting rules stay.\n");
mkdirSync(join(project, "src/routes"), { recursive: true });

for (const name of [
    "gantry-init",
    "gantry-lint",
    "gantry-tokens",
    "gantry-check",
    "gantry-shots",
    "gantry-vite",
]) {
    cpSync(join(gantry, `registry/${name}.ts`), join(project, `scripts/${name}.ts`));
}
cpSync(join(gantry, "registry/agents-design.md"), join(project, "scripts/gantry-agents.md"));
for (const preset of ["dense-pro", "editorial", "playful"]) {
    cpSync(join(gantry, "registry/presets", preset), join(project, "src/design/presets", preset), {
        recursive: true,
    });
}
for (const name of ["tokens.css", "motion.ts", "sound.ts"]) {
    cpSync(join(gantry, "src/design", name), join(project, "src/design/presets/soft-modern", name));
}
cpSync(
    join(gantry, "registry/presets/soft-modern/taste.md"),
    join(project, "src/design/presets/soft-modern/taste.md"),
);

function init(...args: string[]) {
    const result = spawnSync("bun", ["scripts/gantry-init.ts", ...args], {
        cwd: project,
        encoding: "utf8",
    });
    if (result.status !== 0)
        failures.push(`init ${args.join(" ")} exited ${result.status}: ${result.stderr}`);
    return result.stdout;
}

init("--preset", "editorial");
const read = (path: string) => readFileSync(join(project, path), "utf8");
const css = read("src/index.css");
expect("imports tokens", css.includes('@import "./design/tokens.css";'));
expect("imports contract", css.includes('@import "./gantry.css";'));
expect("removes shadcn :root", !css.includes("oklch(1 0 0)"));
expect("removes shadcn @theme inline", !css.includes("--color-background: var(--background)"));
expect("keeps custom variant", css.includes("@custom-variant dark"));
expect("copies editorial tokens", read("src/design/tokens.css").includes("#f6f3ee"));
expect("writes taste", read("src/design/taste.md").includes("Editorial"));
expect(
    "adds check script",
    JSON.parse(read("package.json")).scripts.check === "bun scripts/gantry-check.ts",
);
expect("keeps AGENTS.md content", read("AGENTS.md").includes("Existing rules stay."));
expect("adds pre-flight", read("AGENTS.md").includes("gantry:design:start"));
expect("points CLAUDE.md", read("CLAUDE.md").includes("@AGENTS.md"));
expect("adds vite plugin", read("vite.config.ts").includes("gantryPicks()"));
expect("writes direction route", existsSync(join(project, "src/routes/samples/direction.tsx")));

const snapshot = [
    "src/index.css",
    "AGENTS.md",
    "vite.config.ts",
    "package.json",
    "src/design/tokens.css",
].map(read);
const second = init("--preset", "playful");
expect("second run keeps tokens without --force", read("src/design/tokens.css") === snapshot[4]);
expect(
    "second run is idempotent",
    ["src/index.css", "AGENTS.md", "vite.config.ts", "package.json"].every(
        (path, index) => read(path) === snapshot[index],
    ),
);
expect("second run says it kept tokens", second.includes("Kept src/design/tokens.css"));

writeFileSync(
    join(project, "src/design/taste.md"),
    `${read("src/design/taste.md")}\n- 2026-11-18: keep this decision.\n`,
);
init("--preset", "playful", "--force");
expect("--force swaps tokens", read("src/design/tokens.css").includes("#5b4cff"));
expect(
    "--force keeps decisions",
    read("src/design/taste.md").includes("keep this decision") &&
        read("src/design/taste.md").includes("Playful"),
);

rmSync(project, { recursive: true, force: true });
if (failures.length > 0) {
    console.log(failures.map((failure) => `FAIL ${failure}`).join("\n"));
    process.exit(1);
}
console.log("gantry-init: all checks pass.");
