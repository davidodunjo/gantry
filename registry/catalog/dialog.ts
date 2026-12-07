import { defineCatalogEntry } from "@registry/catalog/schema";
import { z } from "zod";

export const dialogCatalogEntry = defineCatalogEntry({
    name: "dialog",
    title: "Dialog",
    description:
        "Opens a focused task over the page and waits for the person to finish or dismiss it.",
    bases: ["ui-sdk", "base"],
    status: "beta",
    parts: [
        {
            name: "Dialog",
            slot: "dialog",
            element: "none",
            children: ["DialogTrigger", "DialogContent"],
        },
        { name: "DialogTrigger", slot: "dialog-trigger", element: "button" },
        { name: "DialogOverlay", slot: "dialog-overlay", element: "div" },
        {
            name: "DialogContent",
            slot: "dialog-content",
            element: "div",
            children: ["DialogHeader", "DialogFooter"],
        },
        {
            name: "DialogHeader",
            slot: "dialog-header",
            element: "div",
            children: ["DialogTitle", "DialogDescription"],
        },
        { name: "DialogTitle", slot: "dialog-title", element: "h2" },
        { name: "DialogDescription", slot: "dialog-description", element: "p" },
        { name: "DialogFooter", slot: "dialog-footer", element: "div" },
        { name: "DialogClose", slot: "dialog-close", element: "button" },
    ],
    props: z.object({
        open: z.boolean().optional().describe("Whether the dialog is open. Pass it to control it."),
        defaultOpen: z.boolean().default(false),
        modal: z
            .boolean()
            .default(true)
            .describe("Makes the page behind inert and traps focus in the dialog."),
        showCloseButton: z
            .boolean()
            .default(true)
            .describe("On DialogContent: shows the close button in the top corner."),
    }),
    configurable: [
        {
            name: "radius",
            property: "radius",
            tokens: ["rounded-xl", "rounded-2xl"],
            default: "rounded-2xl",
        },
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
            "A short task needs the person's full attention: confirm, rename, invite.",
            "The page should wait until the task is done or dismissed.",
        ],
        avoidWhen: [
            {
                when: "Confirming something destructive that can't be undone",
                instead: "Alert Dialog",
            },
            { when: "A long form or details beside the page", instead: "Sheet" },
            { when: "A few options next to a control", instead: "Popover" },
        ],
        rules: [
            "Every dialog has a DialogTitle, even if it is visually hidden.",
            "Footer buttons use size md: outline for cancel first, then the main action.",
            "Keep it to one task; open a page instead when the content scrolls a lot.",
        ],
    },
    examples: [
        {
            name: "Confirm",
            description: "A title, description and two actions.",
            code: '<Dialog>\n    <DialogTrigger render={<Button variant="outline" />}>Publish post</DialogTrigger>\n    <DialogContent>\n        <DialogHeader>\n            <DialogTitle>Publish this post?</DialogTitle>\n            <DialogDescription>Your team will see it straight away.</DialogDescription>\n        </DialogHeader>\n        <DialogFooter>\n            <DialogClose render={<Button variant="outline" size="md" />}>Cancel</DialogClose>\n            <DialogClose render={<Button size="md" />}>Publish</DialogClose>\n        </DialogFooter>\n    </DialogContent>\n</Dialog>',
        },
    ],
});
