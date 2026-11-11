import { readdir, readFile, writeFile } from "node:fs/promises";

const docsDirectory = "public/components";
const sourceBlockPattern =
    /(## Source\r?\n\r?\n`(components\/ui\/[\w-]+\.tsx)`\r?\n\r?\n```tsx\r?\n)[\s\S]*?(\r?\n```)/;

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

    if (syncedDoc === doc) continue;

    await writeFile(docPath, syncedDoc);
    console.log(`Synced ${docPath}`);
}
