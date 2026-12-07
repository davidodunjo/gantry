import { defineCatalogEntry } from "@registry/catalog/schema";
import { alertVariantNames } from "@registry/styles/alert";
import { z } from "zod";

export const alertCatalogEntry = defineCatalogEntry({
    name: "alert",
    title: "Alert",
    description:
        "A message that stays on the page until the problem or news it carries is dealt with.",
    bases: ["ui-sdk", "base"],
    status: "beta",
    parts: [
        {
            name: "Alert",
            slot: "alert",
            element: "div",
            children: ["AlertTitle", "AlertDescription", "AlertAction"],
        },
        { name: "AlertTitle", slot: "alert-title", element: "div", children: [] },
        { name: "AlertDescription", slot: "alert-description", element: "div" },
        { name: "AlertAction", slot: "alert-action", element: "div" },
    ],
    props: z.object({
        variant: z
            .enum(alertVariantNames)
            .default("default")
            .describe("destructive is for errors and failures: a red ring, icon and title."),
    }),
    configurable: [
        {
            name: "shadow",
            property: "shadow",
            tokens: ["shadow-none", "shadow-xs"],
            default: "shadow-xs",
        },
    ],
    guidance: {
        useWhen: [
            "A persistent notice inside a page: a failed payment, a read-only workspace.",
            "Feedback that belongs to one form or section.",
        ],
        avoidWhen: [
            { when: "A brief confirmation that fades", instead: "Toast" },
            { when: "A decision that blocks the user", instead: "Alert Dialog" },
            { when: "A short status on a row", instead: "Badge" },
        ],
        rules: [
            "Put one icon first as a direct child; it moves the text to the second column.",
            "Alert has role alert, which is announced at once; do not render it on page load unless it is urgent.",
            "A dismiss button goes in AlertAction and gets a Tooltip.",
        ],
    },
    examples: [
        {
            name: "Error",
            description: "A destructive alert with an icon.",
            code: '<Alert variant="destructive"><AlertCircle /><AlertTitle>Payment failed</AlertTitle><AlertDescription>Update your billing details to keep your plan.</AlertDescription></Alert>',
        },
    ],
});
