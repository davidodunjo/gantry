import { defineCatalogEntry } from "@registry/catalog/schema";
import { selectSizeNames } from "@registry/styles/select";
import { z } from "zod";

export const multiSelectCatalogEntry = defineCatalogEntry({
    name: "multi-select",
    title: "Multi Select",
    description: "Picks several options from a searchable list and shows how many are chosen.",
    bases: ["ui-sdk", "base"],
    status: "beta",
    parts: [{ name: "MultiSelect", slot: "multi-select-trigger", element: "button" }],
    props: z.object({
        items: z
            .array(
                z.object({
                    value: z.string(),
                    label: z.string(),
                    disabled: z.boolean().optional(),
                }),
            )
            .describe("The options as data."),
        value: z.array(z.string()).optional(),
        defaultValue: z.array(z.string()).optional(),
        placeholder: z.string().default("Select"),
        searchPlaceholder: z.string().default("Search"),
        supportingText: z.string().optional().describe('Muted text after the count, like "of 12".'),
        showFooter: z.boolean().default(true).describe("The Reset and Select all footer."),
        size: z.enum(selectSizeNames).default("default"),
        disabled: z.boolean().default(false),
        name: z.string().optional(),
        "aria-invalid": z.boolean().optional(),
    }),
    configurable: [
        {
            name: "radius",
            property: "radius",
            tokens: ["rounded-md", "rounded-lg", "rounded-xl"],
            default: "rounded-lg",
        },
    ],
    guidance: {
        useWhen: [
            "Filtering by several values from a list, such as people or statuses.",
            "The field should stay one line however many are chosen.",
        ],
        avoidWhen: [
            { when: "The chosen values should show as chips", instead: "Combobox multiple" },
            { when: "Only one value", instead: "Select" },
            { when: "Fewer than five options always visible", instead: "Checkbox group" },
        ],
        rules: [
            "Give it an aria-label or Field label.",
            "Choosing toggles a row and keeps the list open; the search clears on close.",
        ],
    },
    examples: [
        {
            name: "Team members",
            description: "Several people from a list.",
            code: '<MultiSelect aria-label="Team members" items={people} placeholder="Select team members" />',
        },
    ],
});
