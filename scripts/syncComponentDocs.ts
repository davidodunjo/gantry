import { readdir, readFile, writeFile } from "node:fs/promises";

const docsDirectory = "public/components";
const sourceBlockPattern =
    /(## Source\r?\n\r?\n`(components\/ui\/[\w-]+\.tsx?)`\r?\n\r?\n```tsx\r?\n)[\s\S]*?(\r?\n```)/;

// With --check, nothing is written and the script fails if any spec is out of date.
// The build runs it this way, so a spec cannot ship with stale source.
const isCheck = process.argv.includes("--check");
const staleDocPaths: string[] = [];
const toLf = (text: string) => text.replace(/\r\n/g, "\n");

const docFileNames = (await readdir(docsDirectory)).filter((fileName) => fileName.endsWith(".md"));

for (const docFileName of docFileNames) {
    const docPath = `${docsDirectory}/${docFileName}`;
    const doc = await readFile(docPath, "utf8");
    const sourceBlock = doc.match(sourceBlockPattern);

    if (!sourceBlock) throw new Error(`${docPath} has no Source block`);

    const componentSource = await readFile(`src/${sourceBlock[2]}`, "utf8");
    const normalizedSource = componentSource.replace(/\r\n/g, "\n").trimEnd();
    const syncedDoc = doc.replace(
        sourceBlockPattern,
        (_block, opening: string, _path, closing: string) =>
            `${opening}${normalizedSource}${closing}`,
    );

    if (toLf(syncedDoc) === toLf(doc)) continue;

    if (isCheck) {
        staleDocPaths.push(docPath);
        continue;
    }

    await writeFile(docPath, syncedDoc);
    console.log(`Synced ${docPath}`);
}

if (staleDocPaths.length > 0) {
    console.error(
        `These specs embed stale source. Run \`bun run docs:sync\`:\n${staleDocPaths.join("\n")}`,
    );
    process.exit(1);
}
