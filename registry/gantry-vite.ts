import { appendFileSync, existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import type { Plugin } from "vite";

type SamplePick = {
    board: string;
    title: string;
    question?: string;
    axis: { term: string; explain: string };
    choice: { id: string; label: string; term: string } | null;
    rejected: boolean;
    notes: Record<string, string>;
    boardNote: string;
    variants: { id: string; label: string; term: string; explain: string }[];
    at: string;
};

const picksHeader = `# Picks

Written by SampleBoard. Each entry is a decision made by picking, not describing. The \`taste-encode\` skill turns every \`Status: new\` entry into a token, preset, variant, lint rule or a line in \`taste.md\`, then marks it \`encoded\`.
`;

function formatPick(pick: SamplePick) {
    const when = pick.at.slice(0, 16).replace("T", " ");
    const lines = [
        "",
        `## ${when} · ${pick.board} · ${pick.title}`,
        "",
        ...(pick.question ? [`- Question: ${pick.question}`] : []),
        `- Axis: ${pick.axis.term}, ${pick.axis.explain}`,
        pick.rejected
            ? "- Picked: none of these"
            : `- Picked: ${pick.choice?.label}, ${pick.choice?.term}`,
        `- Options: ${pick.variants.map((variant) => `${variant.label} (${variant.term}: ${variant.explain})`).join("; ")}`,
        ...Object.entries(pick.notes)
            .filter(([, note]) => note.trim())
            .map(([variantId, note]) => {
                const label =
                    pick.variants.find((variant) => variant.id === variantId)?.label ?? variantId;
                return `- Note on ${label}: ${note.trim()}`;
            }),
        ...(pick.boardNote.trim() ? [`- Note on the board: ${pick.boardNote.trim()}`] : []),
        "- Status: new",
    ];
    return `${lines.join("\n")}\n`;
}

function readBody(request: NodeJS.ReadableStream) {
    return new Promise<string>((resolve, reject) => {
        let body = "";
        request.on("data", (chunk) => (body += chunk));
        request.on("end", () => resolve(body));
        request.on("error", reject);
    });
}

export function gantryPicks(options: { directory?: string } = {}): Plugin {
    let picksFile = "";
    let jsonFile = "";

    return {
        name: "gantry-picks",
        apply: "serve",
        configResolved(config) {
            const directory =
                options.directory ??
                (existsSync(join(config.root, "src/design")) ? "src/design" : "design");
            picksFile = join(config.root, directory, "picks.md");
            jsonFile = join(config.root, directory, "picks.json");
        },
        configureServer(server) {
            server.middlewares.use("/__gantry/pick", async (request, response) => {
                if (request.method === "GET") {
                    response.setHeader("content-type", "application/json");
                    response.end(existsSync(jsonFile) ? readFileSync(jsonFile, "utf8") : "[]");
                    return;
                }
                if (request.method !== "POST") {
                    response.statusCode = 405;
                    response.end();
                    return;
                }
                try {
                    const pick = JSON.parse(await readBody(request)) as SamplePick;
                    mkdirSync(dirname(picksFile), { recursive: true });
                    if (!existsSync(picksFile)) writeFileSync(picksFile, picksHeader);
                    appendFileSync(picksFile, formatPick(pick));
                    const all = existsSync(jsonFile)
                        ? (JSON.parse(readFileSync(jsonFile, "utf8")) as SamplePick[])
                        : [];
                    writeFileSync(jsonFile, `${JSON.stringify([...all, pick], null, 4)}\n`);
                    server.config.logger.info(
                        `gantry: ${pick.board} picked ${pick.rejected ? "none" : pick.choice?.label}`,
                    );
                    response.statusCode = 204;
                    response.end();
                } catch (error) {
                    response.statusCode = 400;
                    response.end((error as Error).message);
                }
            });
        },
    };
}
