import { defineCatalogEntry } from "@registry/catalog/schema";
import { buttonUtilityColorNames, buttonUtilitySizeNames } from "@registry/styles/button-utility";
import { z } from "zod";

export const buttonUtilityCatalogEntry = defineCatalogEntry({
    name: "button-utility",
    title: "Button Utility",
    description: "A small icon-only button with a built-in tooltip, for toolbars and table rows.",
    bases: ["ui-sdk", "base"],
    status: "beta",
    parts: [{ name: "ButtonUtility", slot: "button-utility", element: "button", children: [] }],
    props: z.object({
        icon: z.any().describe("An icon component or element from @untitledui/icons."),
        tooltip: z.string().describe("The button's name; shown on hover and read aloud."),
        size: z.enum(buttonUtilitySizeNames).default("default").describe("28 and 32px squares."),
        color: z
            .enum(buttonUtilityColorNames)
            .default("secondary")
            .describe("secondary is a bordered chip; tertiary has no border until hover."),
        disabled: z.boolean().default(false),
    }),
    configurable: [],
    guidance: {
        useWhen: ["Row actions, copy, edit and more buttons in a table or card header."],
        avoidWhen: [
            { when: "A main action with a label", instead: "Button" },
            { when: "Closing a dialog or banner", instead: "Close Button" },
        ],
        rules: [
            "`tooltip` is required: it is the accessible name as well as the hover label.",
            "Pass `render={<Link />}` for a router link.",
        ],
    },
    examples: [
        {
            name: "Row action",
            description: "A quiet edit button.",
            code: '<ButtonUtility icon={Edit01} tooltip="Edit" color="tertiary" onClick={edit} />',
        },
    ],
});
