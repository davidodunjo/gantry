import { existsSync, mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { basename, dirname, join, relative, resolve, sep } from "node:path";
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
    { name: "ui-sdk", registryName: "gneiss", outputPath: "" },
    { name: "base", registryName: "gneiss-base", outputPath: "/base" },
] as const;

const radiusVariables = {
    "radius-xs": "0.125rem",
    "radius-sm": "0.25rem",
    "radius-md": "0.375rem",
    "radius-lg": "0.5rem",
    "radius-xl": "0.75rem",
    "radius-2xl": "1rem",
    "radius-3xl": "1.5rem",
    "radius-4xl": "2rem",
};

type CssTree = { [key: string]: string | CssTree };
type CssNode =
    | { kind: "declaration"; property: string; value: string }
    | { kind: "statement"; text: string }
    | { kind: "block"; prelude: string; children: CssNode[] };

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
                nodes.push(parseDeclaration(chunk));
            }
            if (delimiter === "}") break;
        }
        return nodes;
    }

    return parseNodes();
}

function parseDeclaration(chunk: string): CssNode {
    const colon = chunk.indexOf(":");
    if (colon === -1) throw new Error(`Cannot parse the CSS declaration "${chunk}".`);
    return {
        kind: "declaration",
        property: chunk.slice(0, colon).trim(),
        value: chunk.slice(colon + 1).trim(),
    };
}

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

function buildThemeItem(baseName: string) {
    const themeVariables: Record<string, string> = { ...radiusVariables };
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
        title: "Gneiss theme",
        description: "Gneiss's fonts, colour tokens, shadows, motion and base styles.",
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

function toPosixPath(path: string) {
    return path.replaceAll("\\", "/");
}

function isInside(directory: string, path: string) {
    return path.startsWith(directory + sep);
}

function resolveSourceFile(pathWithoutExtension: string) {
    const sourcePath = [".ts", ".tsx"]
        .map((extension) => pathWithoutExtension + extension)
        .find((candidate) => existsSync(candidate));
    if (!sourcePath) throw new Error(`Cannot find a source file for ${pathWithoutExtension}.`);
    return sourcePath;
}

function readCatalogEntry(componentName: string) {
    const catalogPath = `registry/catalog/${componentName}.ts`;
    const catalogModule: Record<string, CatalogEntry> = require(resolve(catalogPath));
    const catalogEntry = Object.values(catalogModule).find((entry) => entry.name === componentName);
    if (!catalogEntry) throw new Error(`${catalogPath} exports no entry named ${componentName}.`);
    return catalogEntry;
}

function buildComponentItem(baseName: string, componentName: string, registryUrl: string) {
    const componentsDirectory = resolve(`registry/bases/${baseName}/ui`);
    const catalogEntry = readCatalogEntry(componentName);
    const dependencies = new Set<string>();
    const registryDependencies = new Set([`${registryUrl}/theme.json`]);
    const files: { path: string; type: string; target: string }[] = [];
    const sourcePaths = new Set([join(componentsDirectory, `${componentName}.tsx`)]);

    function installSpecifier(specifier: string, sourcePath: string) {
        if (specifier === "@/lib/utils") {
            registryDependencies.add("utils");
            return specifier;
        }
        if (specifier.startsWith(".") || specifier.startsWith("@registry/")) {
            return installLocalSpecifier(specifier, sourcePath);
        }
        if (/^[@#]\//.test(specifier)) {
            throw new Error(`${sourcePath} imports ${specifier}, which the registry cannot ship.`);
        }
        const packageName = getPackageName(specifier);
        if (!providedPackages.has(packageName)) dependencies.add(getPinnedPackage(packageName));
        return specifier;
    }

    function installLocalSpecifier(specifier: string, sourcePath: string) {
        const importedPath = specifier.startsWith(".")
            ? resolve(dirname(sourcePath), specifier)
            : resolve(specifier.replace(/^@registry\//, "registry/"));

        if (isInside(stylesDirectory, importedPath)) {
            sourcePaths.add(resolveSourceFile(importedPath));
            return `@/lib/gneiss/${toPosixPath(relative(stylesDirectory, importedPath))}`;
        }
        if (dirname(importedPath) === componentsDirectory) {
            const dependencyName = basename(importedPath);
            registryDependencies.add(`${registryUrl}/${dependencyName}.json`);
            return `@/components/ui/${dependencyName}`;
        }
        throw new Error(`${sourcePath} imports ${specifier} from outside the ${baseName} base.`);
    }

    for (const sourcePath of sourcePaths) {
        const isComponent = isInside(componentsDirectory, sourcePath);
        const target = toPosixPath(
            isComponent
                ? `components/ui/${relative(componentsDirectory, sourcePath)}`
                : `lib/gneiss/${relative(stylesDirectory, sourcePath)}`,
        );
        const content = readFileSync(sourcePath, "utf8").replace(
            importPattern,
            (_statement, keyword: string, quote: string, specifier: string) =>
                `${keyword}${quote}${installSpecifier(specifier, sourcePath)}${quote}`,
        );

        const outputPath = join(buildDirectory, baseName, target);
        mkdirSync(dirname(outputPath), { recursive: true });
        writeFileSync(outputPath, content);
        files.push({
            path: toPosixPath(outputPath),
            type: isComponent ? "registry:ui" : "registry:lib",
            target,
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
        .map((fileName) => basename(fileName, ".tsx"));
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
