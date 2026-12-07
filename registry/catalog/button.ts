import { defineCatalogEntry } from "@registry/catalog/schema";
import { buttonSizeNames, buttonVariantNames } from "@registry/styles/button";
import { z } from "zod";

export const buttonCatalogEntry = defineCatalogEntry({
    name: "button",
    title: "Button",
    description: "Starts an action or submits a form.",
    bases: ["ui-sdk", "base"],
    status: "beta",
    parts: [{ name: "Button", slot: "button", element: "button" }],
    props: z.object({
        variant: z
            .enum(buttonVariantNames)
            .default("default")
            .describe(
                "default is the one primary action, outline and secondary are supporting actions, ghost is low emphasis, destructive deletes or removes, link reads as inline text.",
            ),
        size: z
            .enum(buttonSizeNames)
            .default("default")
            .describe("Text sizes run xs to xl. icon-* sizes are square, for icon-only buttons."),
        loading: z
            .boolean()
            .default(false)
            .describe("Shows a spinner in place of the content and ignores presses."),
        disabled: z.boolean().default(false),
        type: z.enum(["button", "submit", "reset"]).default("button"),
        children: z.string().describe("The label. Icon-only buttons need an aria-label instead."),
    }),
    configurable: [
        {
            name: "radius",
            property: "radius",
            tokens: ["rounded-md", "rounded-lg", "rounded-xl", "rounded-full"],
            default: "rounded-lg",
        },
        {
            name: "shadow",
            property: "shadow",
            tokens: ["shadow-none", "shadow-xs-skeuomorphic"],
            default: "shadow-xs-skeuomorphic",
        },
    ],
    guidance: {
        useWhen: [
            "The user starts an action: save, send, create, confirm.",
            'Submitting a form, with type="submit".',
        ],
        avoidWhen: [
            { when: "Going to another page", instead: "a Link, or Button with render={<Link />}" },
            { when: "Switching a setting on and off", instead: "Switch or Toggle" },
            { when: "Choosing one of a few options", instead: "Toggle Group or Radio Group" },
        ],
        rules: [
            "One default (solid) button per view. Everything beside it is outline, secondary or ghost.",
            "Labels are verbs: Save, Send invite, Delete project.",
            "Icon-only buttons use an icon-* size and an aria-label.",
            "Every icon-only button gets a Tooltip with its name, opening above it; if the action has a keyboard shortcut, the tooltip shows it as Kbd keys. Never use the title attribute.",
            'Icons beside text take data-icon="inline-start" or "inline-end".',
            "Use loading while an action runs; never swap the label for a spinner by hand.",
        ],
    },
    examples: [
        { name: "Primary", description: "The main action.", code: "<Button>Continue</Button>" },
        {
            name: "With icon",
            description: "An icon before the label.",
            code: '<Button variant="outline"><Plus data-icon="inline-start" />Add member</Button>',
        },
        {
            name: "Icon only",
            description: "A square button with an accessible name.",
            code: '<Button variant="ghost" size="icon" aria-label="Add"><Plus /></Button>',
        },
        {
            name: "Loading",
            description: "While a save runs.",
            code: "<Button loading>Save</Button>",
        },
    ],
});
