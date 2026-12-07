import { defineCatalogEntry } from "@registry/catalog/schema";
import { tableSizeNames } from "@registry/styles/table";
import { z } from "zod";

export const tableCatalogEntry = defineCatalogEntry({
    name: "table",
    title: "Table",
    description: "Rows and columns of data, inside a card.",
    bases: ["ui-sdk", "base"],
    status: "beta",
    parts: [
        {
            name: "Table",
            slot: "table",
            element: "table",
            children: ["TableCaption", "TableHeader", "TableBody", "TableFooter"],
        },
        { name: "TableCard", slot: "table-card", element: "div", children: ["Table"] },
        { name: "TableCaption", slot: "table-caption", element: "caption" },
        { name: "TableHeader", slot: "table-header", element: "thead", children: ["TableRow"] },
        { name: "TableBody", slot: "table-body", element: "tbody", children: ["TableRow"] },
        { name: "TableFooter", slot: "table-footer", element: "tfoot", children: ["TableRow"] },
        {
            name: "TableRow",
            slot: "table-row",
            element: "tr",
            children: ["TableHead", "TableCell"],
        },
        { name: "TableHead", slot: "table-head", element: "th" },
        { name: "TableCell", slot: "table-cell", element: "td" },
        { name: "TableSortButton", slot: "table-sort-button", element: "button" },
    ],
    props: z.object({
        size: z
            .enum(tableSizeNames)
            .default("default")
            .describe("default is Tight (48px rows); md is 56px rows."),
    }),
    configurable: [],
    guidance: {
        useWhen: ["Records with several fields that people compare, sort or select."],
        avoidWhen: [
            { when: "A short list with one line each", instead: "Item" },
            { when: "Layout of non-tabular content", instead: "Card" },
        ],
        rules: [
            "Put a TableCaption (sr-only if hidden) on every table.",
            "Set aria-sort on a TableHead that holds a TableSortButton.",
            'Mark a selected row with data-state="selected".',
            "Hide low-priority columns on phones with max-md:hidden.",
        ],
    },
    examples: [
        {
            name: "Team table",
            description: "A card with two columns.",
            code: '<TableCard>\n    <Table>\n        <TableCaption className="sr-only">Team</TableCaption>\n        <TableHeader>\n            <TableRow>\n                <TableHead>Name</TableHead>\n                <TableHead>Role</TableHead>\n            </TableRow>\n        </TableHeader>\n        <TableBody>\n            <TableRow>\n                <TableCell>Olivia Rhye</TableCell>\n                <TableCell>Designer</TableCell>\n            </TableRow>\n        </TableBody>\n    </Table>\n</TableCard>',
        },
    ],
});
