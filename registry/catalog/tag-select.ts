import { defineCatalogEntry } from "@registry/catalog/schema";
import { tagSelectSizeNames } from "@registry/styles/tag-select";
import { z } from "zod";

export const tagSelectCatalogEntry = defineCatalogEntry({
    name: "tag-select",
    title: "Tag Select",
    description:
        "Picks several items from a list and keeps them as removable tags in the search field.",
    bases: ["ui-sdk", "base"],
    status: "beta",
    parts: [
        {
            name: "TagSelect",
            slot: "combobox-chips",
            element: "div",
            children: ["ComboboxChip"],
        },
    ],
    props: z.object({
        items: z
            .array(
                z.object({
                    value: z.string(),
                    label: z.string(),
                    avatarUrl: z.string().optional(),
                    disabled: z.boolean().optional(),
                }),
            )
            .describe("The options, in the order they are listed."),
        value: z.array(z.string()).optional(),
        defaultValue: z.array(z.string()).optional(),
        placeholder: z.string().default("Search"),
        size: z.enum(tagSelectSizeNames).default("default").describe("36, 40 or 44px field."),
        avatars: z.boolean().default(false).describe("A 16px avatar or initial in each tag."),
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
        useWhen: [
            "Choosing several people, labels or teams from a list you already have.",
            "The choices should stay visible in the field after the list closes.",
        ],
        avoidWhen: [
            { when: "Free-form values people type", instead: "Tag Input" },
            { when: "Choosing from a long list with only a count shown", instead: "Multi Select" },
            { when: "Choosing exactly one", instead: "Combobox or Select" },
        ],
        rules: [
            "Chosen rows keep their check in the list; choosing again removes the tag.",
            "Backspace in an empty field removes the last tag; arrows move between tags.",
            "Pass avatars only when items have a picture or an initial that means something.",
        ],
    },
    examples: [
        {
            name: "Team members",
            description: "Two people chosen, the rest searchable.",
            code: '<TagSelect aria-label="Team members" items={people} defaultValue={["phoenix"]} />',
        },
    ],
});
