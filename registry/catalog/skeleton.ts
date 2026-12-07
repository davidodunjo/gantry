import { defineCatalogEntry } from "@registry/catalog/schema";
import { z } from "zod";

export const skeletonCatalogEntry = defineCatalogEntry({
    name: "skeleton",
    title: "Skeleton",
    description: "A placeholder shaped like the content that is on its way.",
    bases: ["ui-sdk", "base"],
    status: "beta",
    parts: [{ name: "Skeleton", slot: "skeleton", element: "div", children: [] }],
    props: z.object({
        className: z.string().describe("Sets its size and shape: h-4 w-40, size-10 rounded-full."),
    }),
    configurable: [
        {
            name: "radius",
            property: "radius",
            tokens: ["rounded-md", "rounded-lg", "rounded-full"],
            default: "rounded-md",
        },
    ],
    guidance: {
        useWhen: ["Content with a known layout is loading: a card, a list row, a paragraph."],
        avoidWhen: [
            { when: "The layout is not known", instead: "Spinner" },
            { when: "A long task with measurable progress", instead: "Progress" },
        ],
        rules: [
            "Copy the real content's size and spacing so nothing jumps when it loads.",
            "It is hidden from screen readers; put aria-busy on the region that is loading.",
            "It pulses, and stops when reduced motion is on.",
        ],
    },
    examples: [
        {
            name: "Profile",
            description: "An avatar and two lines.",
            code: '<div className="flex items-center gap-3"><Skeleton className="size-10 rounded-full" /><div className="flex flex-col gap-2"><Skeleton className="h-4 w-40" /><Skeleton className="h-4 w-28" /></div></div>',
        },
    ],
});
