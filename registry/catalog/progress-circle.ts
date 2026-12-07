import { defineCatalogEntry } from "@registry/catalog/schema";
import {
    progressCircleShapeNames,
    progressCircleSizeNames,
} from "@registry/styles/progress-circle";
import { z } from "zod";

export const progressCircleCatalogEntry = defineCatalogEntry({
    name: "progress-circle",
    title: "Progress Circle",
    description: "Shows progress as a ring or half ring, with the percentage in the middle.",
    bases: ["ui-sdk", "base"],
    status: "beta",
    parts: [{ name: "ProgressCircle", slot: "progress-circle", element: "div" }],
    props: z.object({
        value: z.number().describe("Between min and max."),
        min: z.number().default(0),
        max: z.number().default(100),
        size: z
            .enum(progressCircleSizeNames)
            .default("default")
            .describe("64, 160, 200, 240 and 280px wide."),
        shape: z.enum(progressCircleShapeNames).default("circle"),
        label: z.string().optional().describe("Small text over the percentage; not shown at xs."),
        "aria-label": z.string().optional().describe("Name what is measured."),
    }),
    configurable: [],
    guidance: {
        useWhen: [
            "One figure is the point: storage used, a goal, a score.",
            "A compact xs ring beside a label in a list row.",
        ],
        avoidWhen: [
            { when: "A task with a label in a row of controls", instead: "Progress" },
            { when: "A wait with no known value", instead: "Spinner" },
        ],
        rules: [
            "It is large by design; pick xs for a row and default or above for a feature.",
            "Pass children to replace the percentage, for example '12 of 20'.",
        ],
    },
    examples: [
        {
            name: "Labelled",
            description: "A ring with a label and percentage.",
            code: '<ProgressCircle value={60} label="Storage used" aria-label="Storage used" />',
        },
        {
            name: "Half",
            description: "A gauge.",
            code: '<ProgressCircle value={75} shape="half" size="md" aria-label="Quota" />',
        },
    ],
});
