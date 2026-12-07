import { defineCatalogEntry } from "@registry/catalog/schema";
import { z } from "zod";

export const toastCatalogEntry = defineCatalogEntry({
    name: "toast",
    title: "Toast",
    description:
        "Tells the person something happened, like a saved change, then goes away on its own.",
    bases: ["ui-sdk", "base"],
    status: "beta",
    parts: [
        { name: "Toaster", slot: "toast-viewport", element: "div" },
        { name: "ToastViewport", slot: "toast-viewport", element: "div", children: ["Toast"] },
        { name: "Toast", slot: "toast", element: "div", children: ["ToastContent"] },
        {
            name: "ToastContent",
            slot: "toast-content",
            element: "div",
            children: ["ToastTitle", "ToastDescription", "ToastAction", "ToastClose"],
        },
        { name: "ToastTitle", slot: "toast-title", element: "h2" },
        { name: "ToastDescription", slot: "toast-description", element: "p" },
        { name: "ToastAction", slot: "toast-action", element: "button" },
        { name: "ToastClose", slot: "toast-close", element: "button" },
    ],
    props: z.object({
        title: z.string().describe("In toast.add(): the main message."),
        description: z.string().optional().describe("In toast.add(): more detail under the title."),
        type: z
            .enum(["default", "success", "error", "info", "warning", "loading"])
            .default("default")
            .describe("In toast.add(): picks the icon; error is red."),
        timeout: z
            .number()
            .default(5000)
            .describe("In toast.add(): ms before it closes; 0 keeps it."),
    }),
    configurable: [
        {
            name: "radius",
            property: "radius",
            tokens: ["rounded-lg", "rounded-xl"],
            default: "rounded-xl",
        },
        {
            name: "shadow",
            property: "shadow",
            tokens: ["shadow-md", "shadow-lg", "shadow-xl"],
            default: "shadow-lg",
        },
    ],
    guidance: {
        useWhen: [
            "Confirming that something the person did worked: saved, sent, copied.",
            "Offering a quick undo after an action.",
        ],
        avoidWhen: [
            { when: "An error the person must fix in a form", instead: "Field error text" },
            { when: "Asking before something happens", instead: "Alert Dialog" },
            { when: "Sonner's toast('...') call style", instead: "Sonner" },
        ],
        rules: [
            "Render one <Toaster /> near the root; call toast.add() from anywhere.",
            "Keep the title short and past tense: Changes saved.",
            "Never put the only way to do something in a toast; it disappears.",
        ],
    },
    examples: [
        {
            name: "Saved",
            description: "A success toast.",
            code: 'toast.add({ title: "Changes saved", description: "Your profile is up to date.", type: "success" })',
        },
    ],
});
