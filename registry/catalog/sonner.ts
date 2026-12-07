import { defineCatalogEntry } from "@registry/catalog/schema";
import { z } from "zod";

export const sonnerCatalogEntry = defineCatalogEntry({
    name: "sonner",
    title: "Sonner",
    description:
        "Toasts with Sonner's one-line API: call toast() from anywhere and one Toaster shows them.",
    bases: ["ui-sdk", "base"],
    status: "beta",
    parts: [{ name: "Toaster", slot: "toast-viewport", element: "div" }],
    props: z.object({
        description: z.string().optional().describe("In toast(): more detail under the message."),
        duration: z
            .number()
            .optional()
            .describe("In toast(): ms before it closes; Infinity keeps it."),
        action: z
            .object({ label: z.string() })
            .optional()
            .describe("In toast(): a button such as Undo, with an onClick."),
    }),
    configurable: [
        {
            name: "radius",
            property: "radius",
            tokens: ["rounded-lg", "rounded-xl"],
            default: "rounded-xl",
        },
    ],
    guidance: {
        useWhen: ["Code that already calls Sonner's toast(), or a promise to report on."],
        avoidWhen: [
            { when: "Building toasts from parts", instead: "Toast" },
            { when: "Asking before something happens", instead: "Alert Dialog" },
        ],
        rules: [
            "Render one <Toaster /> near the root.",
            "Gneiss's toast() covers message, description, action, the typed forms, promise and dismiss; it does not need the sonner package.",
        ],
    },
    examples: [
        {
            name: "Promise",
            description: "Loading, then success or error.",
            code: 'toast.promise(save(), { loading: "Saving…", success: "Saved", error: "Couldn\'t save" })',
        },
    ],
});
