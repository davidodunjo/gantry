import { defineCatalogEntry } from "@registry/catalog/schema";
import { z } from "zod";

export const sheetCatalogEntry = defineCatalogEntry({
    name: "sheet",
    title: "Sheet",
    description:
        "Slides a panel in from an edge of the screen for details or a longer task beside the page.",
    bases: ["ui-sdk", "base"],
    status: "beta",
    parts: [
        {
            name: "Sheet",
            slot: "sheet",
            element: "none",
            children: ["SheetTrigger", "SheetContent"],
        },
        { name: "SheetTrigger", slot: "sheet-trigger", element: "button" },
        { name: "SheetOverlay", slot: "sheet-overlay", element: "div" },
        {
            name: "SheetContent",
            slot: "sheet-content",
            element: "div",
            children: ["SheetHeader", "SheetFooter"],
        },
        {
            name: "SheetHeader",
            slot: "sheet-header",
            element: "div",
            children: ["SheetTitle", "SheetDescription"],
        },
        { name: "SheetTitle", slot: "sheet-title", element: "h2" },
        { name: "SheetDescription", slot: "sheet-description", element: "p" },
        { name: "SheetFooter", slot: "sheet-footer", element: "div" },
        { name: "SheetClose", slot: "sheet-close", element: "button" },
    ],
    props: z.object({
        open: z.boolean().optional().describe("Whether the sheet is open. Pass it to control it."),
        defaultOpen: z.boolean().default(false),
        side: z
            .enum(["top", "right", "bottom", "left"])
            .default("right")
            .describe("On SheetContent: the edge it slides in from."),
        showCloseButton: z
            .boolean()
            .default(true)
            .describe("On SheetContent: shows the close button in the top corner."),
    }),
    configurable: [
        {
            name: "shadow",
            property: "shadow",
            tokens: ["shadow-lg", "shadow-xl", "shadow-2xl"],
            default: "shadow-xl",
        },
        {
            name: "motion",
            property: "motion",
            tokens: ["duration-200", "duration-300"],
            default: "duration-300",
        },
    ],
    guidance: {
        useWhen: [
            "Details or settings for something on the page, kept beside it.",
            "A longer form than a dialog should hold.",
        ],
        avoidWhen: [
            { when: "A short confirm or rename", instead: "Dialog" },
            { when: "A quick task on a phone, closed with a swipe", instead: "Drawer" },
            { when: "Primary navigation that is always there", instead: "Sidebar" },
        ],
        rules: [
            "Every sheet has a SheetTitle.",
            "Put body content in a div with px-4 so it lines up with the header.",
            "Footer buttons use size xs: outline cancel first, then the main action.",
        ],
    },
    examples: [
        {
            name: "Edit profile",
            description: "A header, body and footer actions.",
            code: '<Sheet>\n    <SheetTrigger render={<Button variant="outline" />}>Edit profile</SheetTrigger>\n    <SheetContent>\n        <SheetHeader>\n            <SheetTitle>Edit profile</SheetTitle>\n            <SheetDescription>Update your photo and personal details.</SheetDescription>\n        </SheetHeader>\n        <div className="px-4">…</div>\n        <SheetFooter>\n            <SheetClose render={<Button variant="outline" size="xs" />}>Cancel</SheetClose>\n            <SheetClose render={<Button size="xs" />}>Save</SheetClose>\n        </SheetFooter>\n    </SheetContent>\n</Sheet>',
        },
    ],
});
