import { defineCatalogEntry } from "@registry/catalog/schema";
import { tagInputSizeNames } from "@registry/styles/tag-input";
import { z } from "zod";

export const tagInputCatalogEntry = defineCatalogEntry({
    name: "tag-input",
    title: "Tag Input",
    description:
        "Turns typed words into removable tags inside one field, such as labels or email addresses.",
    bases: ["ui-sdk", "base"],
    status: "beta",
    parts: [
        { name: "TagInput", slot: "tag-input", element: "div", children: ["Tag"] },
        { name: "Tag", slot: "tag", element: "div" },
    ],
    props: z.object({
        value: z.array(z.string()).optional(),
        defaultValue: z.array(z.string()).optional(),
        placeholder: z.string().optional().describe("Shown only while there are no tags."),
        size: z
            .enum(tagInputSizeNames)
            .default("default")
            .describe("36, 40 or 44px; small fields hold default tags, larger ones md tags."),
        maxTags: z.number().int().positive().optional(),
        allowDuplicates: z.boolean().default(false),
        disabled: z.boolean().default(false),
        name: z.string().optional().describe("Submits one value per tag."),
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
        useWhen: ["Free-form values people type, such as labels, keywords or email addresses."],
        avoidWhen: [
            { when: "Choosing from a known list", instead: "Multi Select or Combobox multiple" },
            { when: "Tags shown, not edited", instead: "Tag Group" },
        ],
        rules: [
            "Enter adds a tag; Backspace in an empty field moves to the last tag, then removes it.",
            "Use validate to refuse bad values, and say why in a FieldError.",
        ],
    },
    examples: [
        {
            name: "Labels",
            description: "Free-form labels.",
            code: '<TagInput aria-label="Labels" placeholder="Add a label" />',
        },
    ],
});
