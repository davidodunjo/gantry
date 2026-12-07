import { defineCatalogEntry } from "@registry/catalog/schema";
import { z } from "zod";

export const breadcrumbCatalogEntry = defineCatalogEntry({
    name: "breadcrumb",
    title: "Breadcrumb",
    description: "Shows where the current page sits, with links back up.",
    bases: ["ui-sdk", "base"],
    status: "beta",
    parts: [
        { name: "Breadcrumb", slot: "breadcrumb", element: "nav", children: ["BreadcrumbList"] },
        {
            name: "BreadcrumbList",
            slot: "breadcrumb-list",
            element: "ol",
            children: ["BreadcrumbItem", "BreadcrumbSeparator"],
        },
        {
            name: "BreadcrumbItem",
            slot: "breadcrumb-item",
            element: "li",
            children: ["BreadcrumbLink", "BreadcrumbPage", "BreadcrumbEllipsis"],
        },
        { name: "BreadcrumbLink", slot: "breadcrumb-link", element: "a" },
        { name: "BreadcrumbPage", slot: "breadcrumb-page", element: "span" },
        { name: "BreadcrumbSeparator", slot: "breadcrumb-separator", element: "li" },
        { name: "BreadcrumbEllipsis", slot: "breadcrumb-ellipsis", element: "span" },
    ],
    props: z.object({
        render: z.unknown().optional().describe("On BreadcrumbLink: your router link element."),
    }),
    configurable: [],
    guidance: {
        useWhen: ["Deep hierarchies where people need a way back up."],
        avoidWhen: [
            { when: "Switching between sibling views", instead: "Tabs" },
            { when: "Steps of a process", instead: "Progress" },
        ],
        rules: [
            "The last item is a BreadcrumbPage, not a link.",
            "Put a BreadcrumbSeparator between items, not inside them.",
            "An icon-only link needs an aria-label.",
        ],
    },
    examples: [
        {
            name: "Two levels",
            description: "A link and the current page.",
            code: '<Breadcrumb>\n    <BreadcrumbList>\n        <BreadcrumbItem>\n            <BreadcrumbLink href="/">Home</BreadcrumbLink>\n        </BreadcrumbItem>\n        <BreadcrumbSeparator />\n        <BreadcrumbItem>\n            <BreadcrumbPage>Members</BreadcrumbPage>\n        </BreadcrumbItem>\n    </BreadcrumbList>\n</Breadcrumb>',
        },
    ],
});
