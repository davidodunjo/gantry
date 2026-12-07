import { defineCatalogEntry } from "@registry/catalog/schema";
import { z } from "zod";

export const progressCatalogEntry = defineCatalogEntry({
    name: "progress",
    title: "Progress",
    description: "Shows how far a task has come, or that it is still working.",
    bases: ["ui-sdk", "base"],
    status: "beta",
    parts: [
        {
            name: "Progress",
            slot: "progress",
            element: "div",
            children: ["ProgressLabel", "ProgressValue", "ProgressTrack"],
        },
        { name: "ProgressLabel", slot: "progress-label", element: "span", children: [] },
        { name: "ProgressValue", slot: "progress-value", element: "span", children: [] },
        {
            name: "ProgressTrack",
            slot: "progress-track",
            element: "div",
            children: ["ProgressIndicator"],
        },
        { name: "ProgressIndicator", slot: "progress-indicator", element: "div", children: [] },
    ],
    props: z.object({
        value: z
            .number()
            .nullable()
            .describe("0 to 100. Pass null when the amount of work is unknown: the bar sweeps."),
        "aria-label": z.string().optional().describe("Needed when there is no ProgressLabel."),
    }),
    configurable: [
        {
            name: "radius",
            property: "radius",
            tokens: ["rounded-md", "rounded-full"],
            default: "rounded-md",
        },
    ],
    guidance: {
        useWhen: [
            "A task with a known length: an upload, an export, a setup checklist.",
            "A task of unknown length, with value null.",
        ],
        avoidWhen: [
            {
                when: "A wait of unknown length with no label or place for a bar",
                instead: "Spinner",
            },
            { when: "The value is the main figure on the page", instead: "Progress Circle" },
            { when: "Content is loading in", instead: "Skeleton" },
        ],
        rules: [
            "Name the task with ProgressLabel, or aria-label.",
            "ProgressValue is the percentage; leave it out when the label already says it.",
        ],
    },
    examples: [
        {
            name: "Labelled",
            description: "A task with its name and percentage.",
            code: "<Progress value={60}><ProgressLabel>Exporting video</ProgressLabel><ProgressValue /><ProgressTrack><ProgressIndicator /></ProgressTrack></Progress>",
        },
        {
            name: "Unknown length",
            description: "A sweeping bar.",
            code: '<Progress value={null} aria-label="Connecting"><ProgressTrack><ProgressIndicator /></ProgressTrack></Progress>',
        },
    ],
});
