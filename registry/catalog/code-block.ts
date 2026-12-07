import { defineCatalogEntry } from "@registry/catalog/schema";
import { z } from "zod";

export const codeBlockCatalogEntry = defineCatalogEntry({
    name: "code-block",
    title: "Code Block",
    description: "Syntax-coloured code with optional line numbers, a file name and a copy button.",
    bases: ["ui-sdk", "base"],
    status: "beta",
    parts: [{ name: "CodeBlock", slot: "code-block", element: "figure", children: [] }],
    props: z.object({
        code: z.string().describe("The source text."),
        lang: z.string().default("tsx").describe('Any Shiki language: "ts", "bash", "json"...'),
        title: z.string().optional().describe("A file name. Adds a header with the language."),
        lineNumbers: z.boolean().default(true),
    }),
    configurable: [
        {
            name: "radius",
            property: "radius",
            tokens: ["rounded-lg", "rounded-xl", "rounded-2xl"],
            default: "rounded-xl",
        },
    ],
    guidance: {
        useWhen: [
            "Showing a code sample, a command or a config file.",
            "Code inside an agent's answer.",
        ],
        avoidWhen: [
            { when: "A short value inside a sentence", instead: "inline code" },
            { when: "A key combination", instead: "Kbd" },
        ],
        rules: [
            "Shiki loads in the browser on first use; the plain text shows meanwhile, so give it a title and lang up front.",
            "Turn lineNumbers off for one-line commands.",
            "Give long code a height (className max-h-80): the block scrolls inside.",
        ],
    },
    examples: [
        {
            name: "File",
            description: "A titled file sample.",
            code: '<CodeBlock title="button.tsx" lang="tsx" code={source} />',
        },
    ],
});
