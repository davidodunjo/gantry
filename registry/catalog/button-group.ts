import { defineCatalogEntry } from "@registry/catalog/schema";
import {
    buttonGroupOrientationNames,
    buttonGroupVariantNames,
} from "@registry/styles/button-group";
import { z } from "zod";

export const buttonGroupCatalogEntry = defineCatalogEntry({
    name: "button-group",
    title: "Button Group",
    description: "Joins related buttons into one bar, or into one filled pill.",
    bases: ["ui-sdk", "base"],
    status: "beta",
    parts: [
        {
            name: "ButtonGroup",
            slot: "button-group",
            element: "div",
            children: ["Button", "ButtonGroupText", "ButtonGroupSeparator"],
        },
        { name: "ButtonGroupText", slot: "button-group-text", element: "div" },
        {
            name: "ButtonGroupSeparator",
            slot: "button-group-separator",
            element: "div",
            children: [],
        },
    ],
    props: z.object({
        variant: z
            .enum(buttonGroupVariantNames)
            .default("default")
            .describe(
                "default joins outline buttons into one bar. pill holds small ghost buttons in one filled pill, for composers and toolbars.",
            ),
        orientation: z.enum(buttonGroupOrientationNames).default("horizontal"),
    }),
    configurable: [],
    guidance: {
        useWhen: [
            "Two to five related actions: a view switcher, text alignment, a split button.",
            "pill: small related controls beside a text field, like a composer footer.",
        ],
        avoidWhen: [
            { when: "One value is chosen from a set", instead: "Toggle Group or Tabs" },
            { when: "Unrelated actions", instead: "Separate Buttons with a gap" },
        ],
        rules: [
            "default holds outline Buttons; pill holds ghost Buttons and sets their size itself.",
            "Icon-only buttons inside need an aria-label and a Tooltip.",
            "Give the group an aria-label.",
        ],
    },
    examples: [
        {
            name: "View switcher",
            description: "Three outline buttons in one bar.",
            code: '<ButtonGroup aria-label="Range">\n    <Button variant="outline">Months</Button>\n    <Button variant="outline">Years</Button>\n</ButtonGroup>',
        },
        {
            name: "Pill",
            description: "Small ghost buttons in one filled pill.",
            code: '<ButtonGroup variant="pill" aria-label="Composer">\n    <Button variant="ghost" size="xs">Attach</Button>\n    <Button variant="ghost" size="xs">Model</Button>\n</ButtonGroup>',
        },
    ],
});
