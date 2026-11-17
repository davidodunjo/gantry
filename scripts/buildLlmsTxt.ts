// Writes public/llms.txt (an index of the specs) and public/llms-full.txt (every spec joined).
// Both come from public/components/*.md, so they cannot drift from the specs. Run with `bun run llms:build`.

import { readdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { gantryRules } from "../registry/gantry-lint";

const siteUrl = "https://gantry.ronaodunjo.workers.dev";
const specDirectory = "public/components";

type Spec = {
    name: string;
    title: string;
    description: string;
    body: string;
};

function readSpec(fileName: string): Spec {
    const source = readFileSync(join(specDirectory, fileName), "utf8").replace(/\r\n/g, "\n");
    const frontmatter = source.match(/^---\n([\s\S]*?)\n---\n?/);
    if (!frontmatter) throw new Error(`${fileName} has no frontmatter`);

    const fields = new Map(
        frontmatter[1]
            .split("\n")
            .filter((line) => line.includes(":"))
            .map((line) => {
                const separator = line.indexOf(":");
                return [line.slice(0, separator).trim(), line.slice(separator + 1).trim()];
            }),
    );
    const title = fields.get("title");
    const description = fields.get("description");
    if (!title || !description) {
        throw new Error(`${fileName} needs a title and a description in its frontmatter`);
    }

    return {
        name: fileName.replace(/\.md$/, ""),
        title,
        description,
        body: source.slice(frontmatter[0].length).trim(),
    };
}

const specs = readdirSync(specDirectory)
    .filter((fileName) => fileName.endsWith(".md"))
    .map(readSpec)
    .sort(
        (a, b) =>
            a.title.localeCompare(b.title, "en", { sensitivity: "base" }) ||
            a.name.localeCompare(b.name),
    );

const title = "# Gantry";
const summary =
    "> Gantry is shadcn's API with the Untitled UI look: a monochrome component library built on Base UI, Tailwind 4 and Motion.";

const install = `## Install

Add the registry to \`components.json\`:

\`\`\`json
{
    "registries": {
        "@gantry": "${siteUrl}/r/{name}.json"
    }
}
\`\`\`

Add a component with \`bunx shadcn@latest add @gantry/<name>\`, or skip the setup with \`bunx shadcn@latest add ${siteUrl}/r/<name>.json\`.

Every component installs the \`theme\` item, which carries Gantry's tokens, Inter Tight, the shadow and the animations. Installing overwrites any shadcn component of the same name, such as the \`button.tsx\` a new shadcn project starts with. Leave \`iconLibrary\` in \`components.json\` as it is: Gantry's components import \`@untitledui/icons\` themselves and install it.

shadcn cannot add Obel Mono, the only mono font, so add it yourself. Put this import on the first line of the CSS file, above \`@import "tailwindcss"\`, or the browser ignores it:

\`\`\`css
@import url("${siteUrl}/fonts/obel-mono/obel-mono.css");
\`\`\``;

const rules = `## Rules

${gantryRules.map((rule) => `- ${rule.text}`).join("\n")}

Run \`bun scripts/gantry-lint.ts\` to check app code against these rules. It comes with the \`rules\` item, which every component installs through \`theme\`, along with a Claude Code skill at \`.claude/skills/gantry/SKILL.md\`.`;

const componentLines = specs
    .map((spec) => `- [${spec.title}](${siteUrl}/components/${spec.name}.md): ${spec.description}`)
    .join("\n");

const index = [
    `${title}\n\n${summary}`,
    install,
    rules,
    `## Components\n\n${componentLines}`,
    `## Optional\n\n- [Full specs](${siteUrl}/llms-full.txt): every component spec in one file.`,
].join("\n\n");

const full = [`${title}\n\n${summary}`, install, rules, ...specs.map((spec) => spec.body)].join(
    "\n\n---\n\n",
);

writeFileSync("public/llms.txt", `${index}\n`);
writeFileSync("public/llms-full.txt", `${full}\n`);
console.log(`Wrote public/llms.txt and public/llms-full.txt with ${specs.length} components.`);
