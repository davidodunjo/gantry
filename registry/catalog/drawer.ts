import { defineCatalogEntry } from "@registry/catalog/schema";
import { z } from "zod";

export const drawerCatalogEntry = defineCatalogEntry({
    name: "drawer",
    title: "Drawer",
    description:
        "A sheet that slides in from an edge and closes with a swipe, for quick tasks on touch screens.",
    bases: ["ui-sdk", "base"],
    status: "beta",
    parts: [
        {
            name: "Drawer",
            slot: "drawer",
            element: "none",
            children: ["DrawerTrigger", "DrawerContent"],
        },
        { name: "DrawerTrigger", slot: "drawer-trigger", element: "button" },
        { name: "DrawerOverlay", slot: "drawer-overlay", element: "div" },
        {
            name: "DrawerContent",
            slot: "drawer-content",
            element: "div",
            children: ["DrawerHeader", "DrawerFooter"],
        },
        { name: "DrawerSwipeHandle", slot: "drawer-swipe-handle", element: "div" },
        {
            name: "DrawerHeader",
            slot: "drawer-header",
            element: "div",
            children: ["DrawerTitle", "DrawerDescription"],
        },
        { name: "DrawerTitle", slot: "drawer-title", element: "h2" },
        { name: "DrawerDescription", slot: "drawer-description", element: "p" },
        { name: "DrawerFooter", slot: "drawer-footer", element: "div" },
        { name: "DrawerClose", slot: "drawer-close", element: "button" },
    ],
    props: z.object({
        open: z.boolean().optional().describe("Whether it is open. Pass it to control it."),
        defaultOpen: z.boolean().default(false),
        swipeDirection: z
            .enum(["down", "up", "left", "right"])
            .default("down")
            .describe("The swipe that closes it, which also picks its edge: down is the bottom."),
        showSwipeHandle: z.boolean().default(false).describe("Shows the grab handle."),
        modal: z.boolean().default(true),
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
    ],
    guidance: {
        useWhen: [
            "A quick task or a few choices on a phone, where a bottom sheet is expected.",
            "Content people may want to drag away to dismiss.",
        ],
        avoidWhen: [
            { when: "Details or a long form beside the page on desktop", instead: "Sheet" },
            { when: "A short confirm", instead: "Alert Dialog" },
        ],
        rules: [
            "Every drawer has a DrawerTitle.",
            "Show the swipe handle on bottom and top drawers so the swipe is discoverable.",
            "Keep a visible close or cancel button; not everyone can swipe.",
        ],
    },
    examples: [
        {
            name: "Share",
            description: "A bottom sheet with two actions.",
            code: '<Drawer showSwipeHandle>\n    <DrawerTrigger render={<Button variant="outline" />}>Share link</DrawerTrigger>\n    <DrawerContent>\n        <DrawerHeader>\n            <DrawerTitle>Share this project</DrawerTitle>\n            <DrawerDescription>Anyone with the link can view it.</DrawerDescription>\n        </DrawerHeader>\n        <DrawerFooter>\n            <DrawerClose render={<Button variant="outline" size="xs" />}>Cancel</DrawerClose>\n            <DrawerClose render={<Button size="xs" />}>Copy link</DrawerClose>\n        </DrawerFooter>\n    </DrawerContent>\n</Drawer>',
        },
    ],
});
