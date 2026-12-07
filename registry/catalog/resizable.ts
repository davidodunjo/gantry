import { defineCatalogEntry } from "@registry/catalog/schema";
import { resizableDirectionNames } from "@registry/styles/resizable";
import { z } from "zod";

export const resizableCatalogEntry = defineCatalogEntry({
    name: "resizable",
    title: "Resizable",
    description: "Panels sized by dragging the line between them or with the arrow keys.",
    bases: ["ui-sdk", "base"],
    status: "beta",
    parts: [
        {
            name: "ResizablePanelGroup",
            slot: "resizable-panel-group",
            element: "div",
            children: ["ResizablePanel", "ResizableHandle"],
        },
        { name: "ResizablePanel", slot: "resizable-panel", element: "div" },
        { name: "ResizableHandle", slot: "resizable-handle", element: "div" },
    ],
    props: z.object({
        direction: z.enum(resizableDirectionNames).default("horizontal"),
        defaultSize: z.number().optional().describe("On ResizablePanel: a percentage."),
        minSize: z.number().optional().describe("On ResizablePanel: a percentage."),
        maxSize: z.number().optional().describe("On ResizablePanel: a percentage."),
        withHandle: z.boolean().default(false).describe("On ResizableHandle: a small grip."),
    }),
    configurable: [],
    guidance: {
        useWhen: [
            "Layouts where people choose how much room each pane gets, like a file list beside an editor.",
        ],
        avoidWhen: [{ when: "A pane that only opens and closes", instead: "Collapsible or Sheet" }],
        rules: [
            "Put a ResizableHandle between two panels and give it an aria-label.",
            "Give the group a size.",
            "The Base UI version is hand-built (Base UI has no resizable): it lacks UI SDK's collapsible panels, pixel sizes and saved layouts.",
        ],
    },
    examples: [
        {
            name: "Two panes",
            description: "Files beside an editor.",
            code: '<ResizablePanelGroup direction="horizontal" className="h-72">\n    <ResizablePanel defaultSize={35} minSize={20}>Files</ResizablePanel>\n    <ResizableHandle aria-label="Resize files" />\n    <ResizablePanel>Editor</ResizablePanel>\n</ResizablePanelGroup>',
        },
    ],
});
