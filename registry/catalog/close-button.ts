import { defineCatalogEntry } from "@registry/catalog/schema";
import { closeButtonSizeNames, closeButtonThemeNames } from "@registry/styles/close-button";
import { z } from "zod";

export const closeButtonCatalogEntry = defineCatalogEntry({
    name: "close-button",
    title: "Close Button",
    description: "A quiet icon button that dismisses a dialog, sheet, banner or tag.",
    bases: ["ui-sdk", "base"],
    status: "beta",
    parts: [{ name: "CloseButton", slot: "button", element: "button", children: [] }],
    props: z.object({
        size: z.enum(closeButtonSizeNames).default("default").describe("28, 36, 40 and 44px."),
        theme: z
            .enum(closeButtonThemeNames)
            .default("light")
            .describe("dark is for dark surfaces: a white icon with a white hover wash."),
        "aria-label": z.string().default("Close").describe("Name what it closes."),
        disabled: z.boolean().default(false),
    }),
    configurable: [],
    guidance: {
        useWhen: ["Dismissing a dialog, sheet, drawer, banner or notification."],
        avoidWhen: [
            { when: "Removing a chip or tag", instead: "Tag with onRemove" },
            { when: "Clearing a text field", instead: "Input Group with a ghost icon button" },
        ],
        rules: [
            "Dialog and Sheet already render their own close button; use this for custom surfaces.",
            "Every icon-only button gets a Tooltip with its name, never the title attribute.",
        ],
    },
    examples: [
        {
            name: "Banner dismiss",
            description: "A close button with an onClick.",
            code: "<CloseButton onClick={dismiss} />",
        },
    ],
});
