import { defineCatalogEntry } from "@registry/catalog/schema";
import { z } from "zod";

export const sectionDividerCatalogEntry = defineCatalogEntry({
    name: "section-divider",
    title: "Section Divider",
    description: "A thin rule that separates the sections of a page.",
    bases: ["ui-sdk", "base"],
    status: "beta",
    parts: [{ name: "SectionDivider", slot: "section-divider", element: "div", children: [] }],
    props: z.object({ className: z.string().optional() }),
    configurable: [],
    guidance: {
        useWhen: ["Between full-width sections of a marketing or docs page."],
        avoidWhen: [{ when: "Separating items inside a menu or card", instead: "Separator" }],
        rules: ["It centres itself in a 1280px column with 16px (32px from md) side padding."],
    },
    examples: [
        {
            name: "Between sections",
            description: "A rule under a section.",
            code: "<SectionDivider />",
        },
    ],
});
