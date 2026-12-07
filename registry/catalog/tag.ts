import { defineCatalogEntry } from "@registry/catalog/schema";
import { tagSizeNames } from "@registry/styles/tag";
import { z } from "zod";

export const tagCatalogEntry = defineCatalogEntry({
    name: "tag",
    title: "Tag",
    description: "A chip for a topic, filter or value that can be selected or removed.",
    bases: ["ui-sdk", "base"],
    status: "beta",
    parts: [
        { name: "TagGroup", slot: "tag-group", element: "div", children: ["Tag"] },
        { name: "Tag", slot: "tag", element: "div" },
    ],
    props: z.object({
        size: z
            .enum(tagSizeNames)
            .default("default")
            .describe("Set on TagGroup. 12px, 14px and a taller 14px."),
        selectionMode: z
            .enum(["none", "single", "multiple"])
            .default("none")
            .describe("Set on TagGroup. A selectable tag needs a value."),
        count: z.number().optional().describe("Set on Tag. A small count after the label."),
        dot: z
            .boolean()
            .default(false)
            .describe("Set on Tag. A green status dot before the label."),
        avatarSrc: z.string().optional().describe("Set on Tag. A 16px photo before the label."),
        onRemove: z.function().optional().describe("Set on Tag. Shows a remove button."),
    }),
    configurable: [],
    guidance: {
        useWhen: [
            "Filters or topics a person adds, selects or removes.",
            "Showing the values chosen in a multi-select.",
        ],
        avoidWhen: [
            { when: "A read-only status label", instead: "Badge" },
            { when: "Typing free text into chips", instead: "Tag Input" },
        ],
        rules: [
            "Wrap tags in a TagGroup, which gives the group role and spacing.",
            "A removable tag needs a removeLabel that names it, such as Remove Design.",
            "Selection is on the group; give every selectable Tag a unique value.",
        ],
    },
    examples: [
        {
            name: "Removable",
            description: "Tags with remove buttons.",
            code: '<TagGroup aria-label="Topics">\n    <Tag onRemove={remove} removeLabel="Remove Design">Design</Tag>\n</TagGroup>',
        },
        {
            name: "Filter",
            description: "Tags that toggle on and off.",
            code: '<TagGroup selectionMode="multiple" aria-label="Filters">\n    <Tag value="open">Open</Tag>\n    <Tag value="closed">Closed</Tag>\n</TagGroup>',
        },
    ],
});
