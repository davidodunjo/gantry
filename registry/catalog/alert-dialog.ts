import { defineCatalogEntry } from "@registry/catalog/schema";
import { z } from "zod";

export const alertDialogCatalogEntry = defineCatalogEntry({
    name: "alert-dialog",
    title: "Alert Dialog",
    description:
        "Asks the person to confirm or cancel an action that matters, and can't be dismissed by clicking outside.",
    bases: ["ui-sdk", "base"],
    status: "beta",
    parts: [
        {
            name: "AlertDialog",
            slot: "alert-dialog",
            element: "none",
            children: ["AlertDialogTrigger", "AlertDialogContent"],
        },
        { name: "AlertDialogTrigger", slot: "alert-dialog-trigger", element: "button" },
        { name: "AlertDialogOverlay", slot: "alert-dialog-overlay", element: "div" },
        {
            name: "AlertDialogContent",
            slot: "alert-dialog-content",
            element: "div",
            children: ["AlertDialogHeader", "AlertDialogFooter"],
        },
        {
            name: "AlertDialogHeader",
            slot: "alert-dialog-header",
            element: "div",
            children: ["AlertDialogMedia", "AlertDialogTitle", "AlertDialogDescription"],
        },
        { name: "AlertDialogMedia", slot: "alert-dialog-media", element: "div" },
        { name: "AlertDialogTitle", slot: "alert-dialog-title", element: "h2" },
        { name: "AlertDialogDescription", slot: "alert-dialog-description", element: "p" },
        {
            name: "AlertDialogFooter",
            slot: "alert-dialog-footer",
            element: "div",
            children: ["AlertDialogCancel", "AlertDialogAction"],
        },
        { name: "AlertDialogCancel", slot: "alert-dialog-cancel", element: "button" },
        { name: "AlertDialogAction", slot: "alert-dialog-action", element: "button" },
    ],
    props: z.object({
        open: z.boolean().optional().describe("Whether it is open. Pass it to control it."),
        defaultOpen: z.boolean().default(false),
        variant: z
            .enum(["default", "destructive"])
            .default("default")
            .describe("On AlertDialogMedia: destructive colours the icon red."),
    }),
    configurable: [
        {
            name: "radius",
            property: "radius",
            tokens: ["rounded-xl", "rounded-2xl"],
            default: "rounded-xl",
        },
        {
            name: "shadow",
            property: "shadow",
            tokens: ["shadow-lg", "shadow-xl", "shadow-2xl"],
            default: "shadow-xl",
        },
    ],
    guidance: {
        useWhen: [
            "Confirming something destructive or hard to undo: delete, discard, leave.",
            "The person must choose before going on.",
        ],
        avoidWhen: [
            { when: "A task with fields or free content", instead: "Dialog" },
            { when: "Telling the person something already happened", instead: "Toast" },
        ],
        rules: [
            "Say what will happen in the title and the action label: Delete post, not OK.",
            "Cancel comes first; a destructive action uses variant destructive on the action and media.",
            "Use it rarely; frequent confirms train people to click through.",
        ],
    },
    examples: [
        {
            name: "Delete",
            description: "A destructive confirm with an icon.",
            code: '<AlertDialog>\n    <AlertDialogTrigger render={<Button variant="outline" />}>Delete post</AlertDialogTrigger>\n    <AlertDialogContent>\n        <AlertDialogHeader>\n            <AlertDialogMedia variant="destructive">\n                <Trash01 />\n            </AlertDialogMedia>\n            <AlertDialogTitle>Delete blog post</AlertDialogTitle>\n            <AlertDialogDescription>This action cannot be undone.</AlertDialogDescription>\n        </AlertDialogHeader>\n        <AlertDialogFooter>\n            <AlertDialogCancel>Cancel</AlertDialogCancel>\n            <AlertDialogAction variant="destructive">Delete</AlertDialogAction>\n        </AlertDialogFooter>\n    </AlertDialogContent>\n</AlertDialog>',
        },
    ],
});
