// Writes a shadcn registry for each base into .registry-build/, from the components on disk, the
// catalog and src/styles.css. `shadcn build` then turns each into public/r/*.json (UI SDK) and
// public/r/base/*.json (Base UI). Reruns start from an empty .registry-build/ and public/r/.
// REGISTRY_SITE_URL overrides the site in registry dependency URLs, for testing against localhost.

import { existsSync, mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { dirname, join, relative, resolve } from "node:path";
import type { CatalogEntry } from "../registry/catalog/schema";
import { siteUrl as defaultSiteUrl } from "../src/lib/registry";

const siteUrl = process.env.REGISTRY_SITE_URL ?? defaultSiteUrl;
const buildDirectory = ".registry-build";
const stylesDirectory = resolve("registry/styles");
const providedPackages = new Set(["react", "react-dom"]);
const importPattern = /((?:from|import)\s*\(?\s*)(["'])([^"']+)\2/g;
const packageVersions: Record<string, string> = JSON.parse(
    readFileSync("package.json", "utf8"),
).dependencies;

const bases = [
    { name: "ui-sdk", registryName: "gantry", outputPath: "" },
    { name: "base", registryName: "gantry-base", outputPath: "/base" },
] as const;

type CssTree = { [key: string]: string | CssTree };
type CssNode =
    | { kind: "declaration"; property: string; value: string }
    | { kind: "statement"; text: string }
    | { kind: "block"; prelude: string; children: CssNode[] };

// Reads CSS into declarations, statements and nested blocks. Enough for src/styles.css, which
// holds no braces or semicolons inside strings.
function parseCss(source: string) {
    const text = source.replace(/\/\*[\s\S]*?\*\//g, "");
    let position = 0;

    function parseNodes(): CssNode[] {
        const nodes: CssNode[] = [];
        while (position < text.length) {
            const end = text.slice(position).search(/[{};]/);
            if (end === -1) break;
            const chunk = text
                .slice(position, position + end)
                .replace(/\s+/g, " ")
                .trim();
            const delimiter = text[position + end];
            position += end + 1;

            if (delimiter === "{") {
                nodes.push({ kind: "block", prelude: chunk, children: parseNodes() });
            } else if (chunk.startsWith("@")) {
                nodes.push({ kind: "statement", text: chunk });
            } else if (chunk) {
                const colon = chunk.indexOf(":");
                nodes.push({
                    kind: "declaration",
                    property: chunk.slice(0, colon).trim(),
                    value: chunk.slice(colon + 1).trim(),
                });
            }
            if (delimiter === "}") break;
        }
        return nodes;
    }

    return parseNodes();
}

// shadcn's `css` shape: declarations as strings, at-rules without a body as empty objects,
// blocks as nested objects. Blocks with the same prelude merge, as they do in CSS.
function convertCssNodesToTree(nodes: CssNode[], tree: CssTree = {}) {
    for (const node of nodes) {
        if (node.kind === "declaration") tree[node.property] = node.value;
        if (node.kind === "statement") tree[node.text] = {};
        if (node.kind === "block") {
            const existing = tree[node.prelude];
            tree[node.prelude] = convertCssNodesToTree(
                node.children,
                typeof existing === "object" ? existing : {},
            );
        }
    }
    return tree;
}

// Gantry's look as one item: fonts, tokens, keyframes and base styles from src/styles.css.
function buildThemeItem(baseName: string) {
    // shadcn replaces a token already in the user's @theme only when the theme item itself is
    // added, never as a dependency. Gantry uses Tailwind's default radius scale, so it is spelled
    // out here to replace shadcn's, which makes rounded-lg 10px instead of 8px.
    const themeVariables: Record<string, string> = {
        "radius-xs": "0.125rem",
        "radius-sm": "0.25rem",
        "radius-md": "0.375rem",
        "radius-lg": "0.5rem",
        "radius-xl": "0.75rem",
        "radius-2xl": "1rem",
        "radius-3xl": "1.5rem",
        "radius-4xl": "2rem",
    };
    // UI SDK's layer has to come before Tailwind's. shadcn adds imports after the existing ones,
    // but writes an empty `@layer` statement at the top of the file, which fixes the order.
    const css: CssTree = baseName === "ui-sdk" ? { "@layer ui-sdk": {} } : {};
    const dependencies = new Set<string>();

    for (const node of parseCss(readFileSync("src/styles.css", "utf8"))) {
        if (node.kind === "statement") {
            const importedPackage = node.text.match(/^@import "([^"]+)"$/)?.[1];
            if (importedPackage === "tailwindcss") continue;
            if (importedPackage?.startsWith("@ui-sdk/") && baseName !== "ui-sdk") continue;
            if (importedPackage) dependencies.add(getPackageName(importedPackage));
            css[node.text] = {};
            continue;
        }
        if (node.kind !== "block") throw new Error(`Unexpected top-level CSS: ${node.property}`);

        // Everything outside @theme goes in `css`, whose declarations replace the user's own,
        // so :root and .dark colours take over even when the theme comes in as a dependency.
        if (node.prelude !== "@theme inline") {
            convertCssNodesToTree([node], css);
            continue;
        }
        for (const child of node.children) {
            if (child.kind === "declaration") themeVariables[child.property.slice(2)] = child.value;
            if (child.kind === "block") convertCssNodesToTree([child], css);
            if (child.kind === "statement") throw new Error(`Unexpected ${child.text} in @theme.`);
        }
    }

    return {
        name: "theme",
        type: "registry:style",
        title: "Gantry theme",
        description: "Gantry's fonts, colour tokens, shadows, motion and base styles.",
        dependencies: [...dependencies].map(getPinnedPackage).sort(),
        registryDependencies: ["utils"],
        cssVars: { theme: themeVariables },
        css,
    };
}

function getPackageName(specifier: string) {
    const parts = specifier.split("/");
    return specifier.startsWith("@") ? parts.slice(0, 2).join("/") : parts[0];
}

function getPinnedPackage(packageName: string) {
    const version = packageVersions[packageName];
    if (!version)
        throw new Error(`${packageName} is imported but not in package.json dependencies.`);
    return `${packageName}@${version}`;
}

function resolveSourceFile(pathWithoutExtension: string) {
    const sourcePath = [".ts", ".tsx"]
        .map((extension) => pathWithoutExtension + extension)
        .find((candidate) => existsSync(candidate));
    if (!sourcePath) throw new Error(`Cannot find a source file for ${pathWithoutExtension}.`);
    return sourcePath;
}

// Follows a component's imports through registry/styles and rewrites them to where shadcn
// installs each file: components in @/components/ui, styles modules in @/lib/gantry.
function buildComponentItem(baseName: string, componentName: string, registryUrl: string) {
    const componentsDirectory = resolve(`registry/bases/${baseName}/ui`);
    const catalogEntry = Object.values(
        require(resolve(`registry/catalog/${componentName}.ts`)) as Record<string, CatalogEntry>,
    )[0];
    const dependencies = new Set<string>();
    const registryDependencies = new Set([`${registryUrl}/theme.json`]);
    const files: { path: string; type: string; target: string }[] = [];
    const pendingPaths = [join(componentsDirectory, `${componentName}.tsx`)];
    const visitedPaths = new Set<string>();

    while (pendingPaths.length > 0) {
        const sourcePath = pendingPaths.pop()!;
        if (visitedPaths.has(sourcePath)) continue;
        visitedPaths.add(sourcePath);

        const isComponent = sourcePath.startsWith(componentsDirectory);
        const target = isComponent
            ? `components/ui/${relative(componentsDirectory, sourcePath)}`
            : `lib/gantry/${relative(stylesDirectory, sourcePath)}`;
        const content = readFileSync(sourcePath, "utf8").replace(
            importPattern,
            (statement, keyword: string, quote: string, specifier: string) => {
                if (specifier === "@/lib/utils") {
                    registryDependencies.add("utils");
                    return statement;
                }
                const isLocal = specifier.startsWith(".") || specifier.startsWith("@registry/");
                if (!isLocal && /^[@#]\//.test(specifier)) {
                    throw new Error(
                        `${sourcePath} imports ${specifier}, which the registry cannot ship.`,
                    );
                }
                if (!isLocal) {
                    const packageName = getPackageName(specifier);
                    if (!providedPackages.has(packageName))
                        dependencies.add(getPinnedPackage(packageName));
                    return statement;
                }

                const importedPath = specifier.startsWith(".")
                    ? resolve(dirname(sourcePath), specifier)
                    : resolve(specifier.replace(/^@registry\//, "registry/"));
                const rewrite = (installedSpecifier: string) =>
                    `${keyword}${quote}${installedSpecifier}${quote}`;

                if (importedPath.startsWith(stylesDirectory)) {
                    pendingPaths.push(resolveSourceFile(importedPath));
                    return rewrite(
                        `@/lib/gantry/${relative(stylesDirectory, importedPath).replaceAll("\\", "/")}`,
                    );
                }
                if (dirname(importedPath) === componentsDirectory) {
                    const dependencyName = relative(componentsDirectory, importedPath);
                    registryDependencies.add(`${registryUrl}/${dependencyName}.json`);
                    return rewrite(`@/components/ui/${dependencyName}`);
                }
                throw new Error(
                    `${sourcePath} imports ${specifier} from outside the ${baseName} base.`,
                );
            },
        );

        const outputPath = join(buildDirectory, baseName, target);
        mkdirSync(dirname(outputPath), { recursive: true });
        writeFileSync(outputPath, content);
        files.push({
            path: outputPath.replaceAll("\\", "/"),
            type: isComponent ? "registry:ui" : "registry:lib",
            target: target.replaceAll("\\", "/"),
        });
    }

    return {
        name: componentName,
        type: "registry:ui",
        title: catalogEntry.title,
        description: catalogEntry.description,
        dependencies: [...dependencies].sort(),
        registryDependencies: [...registryDependencies].sort(),
        files: files.sort((first, second) => first.target.localeCompare(second.target)),
    };
}

rmSync(buildDirectory, { recursive: true, force: true });
rmSync("public/r", { recursive: true, force: true });

for (const base of bases) {
    const registryUrl = `${siteUrl}/r${base.outputPath}`;
    const componentNames = readdirSync(`registry/bases/${base.name}/ui`)
        .filter((fileName) => fileName.endsWith(".tsx"))
        .map((fileName) => fileName.slice(0, -".tsx".length));
    const registry = {
        $schema: "https://ui.shadcn.com/schema/registry.json",
        name: base.registryName,
        homepage: siteUrl,
        items: [
            buildThemeItem(base.name),
            ...componentNames.map((componentName) =>
                buildComponentItem(base.name, componentName, registryUrl),
            ),
        ],
    };
    writeFileSync(
        join(buildDirectory, base.name, "registry.json"),
        `${JSON.stringify(registry, null, 4)}\n`,
    );
    console.log(`${base.name}: ${registry.items.length} items for ${registryUrl}`);
}
