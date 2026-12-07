import { defineCatalogEntry } from "@registry/catalog/schema";
import { inputSizeNames } from "@registry/styles/input";
import { z } from "zod";

export const inputGroupCatalogEntry = defineCatalogEntry({
    name: "input-group",
    title: "Input Group",
    description: "Puts icons, text and buttons inside or beside an input, in one field.",
    bases: ["ui-sdk", "base"],
    status: "beta",
    parts: [
        {
            name: "InputGroup",
            slot: "input-group",
            element: "div",
            children: ["InputGroupAddon", "InputGroupInput", "InputGroupTextarea"],
        },
        {
            name: "InputGroupAddon",
            slot: "input-group-addon",
            element: "div",
            children: ["InputGroupText", "InputGroupButton"],
        },
        { name: "InputGroupText", slot: "input-group-text", element: "span" },
        { name: "InputGroupButton", slot: "button", element: "button" },
        { name: "InputGroupInput", slot: "input-group-control", element: "input" },
        { name: "InputGroupTextarea", slot: "input-group-control", element: "textarea" },
    ],
    props: z.object({
        size: z
            .enum(inputSizeNames)
            .default("default")
            .describe(
                "Sets the height and text size of the control and its addons: 36, 40 and 44px.",
            ),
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
            "An input with a leading icon, a currency or protocol prefix, or a trailing action such as copy or clear.",
            'A textarea with a footer bar: InputGroupAddon align="block-end".',
        ],
        avoidWhen: [{ when: "A plain input", instead: "Input" }],
        rules: [
            "Put InputGroupInput or InputGroupTextarea in the group, never a bare Input.",
            "align sets the addon's side: inline-start, inline-end, block-start or block-end. attached makes it a boxed addon with a divider, like Untitled's https:// prefix.",
            "An icon-only InputGroupButton gets a Tooltip with its name.",
        ],
    },
    examples: [
        {
            name: "Search",
            description: "A leading icon.",
            code: '<InputGroup>\n    <InputGroupAddon>\n        <SearchLg />\n    </InputGroupAddon>\n    <InputGroupInput aria-label="Search" placeholder="Search" />\n</InputGroup>',
        },
    ],
});
