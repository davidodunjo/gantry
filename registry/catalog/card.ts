import { defineCatalogEntry } from "@registry/catalog/schema";
import { cardSizeNames } from "@registry/styles/card";
import { z } from "zod";

export const cardCatalogEntry = defineCatalogEntry({
    name: "card",
    title: "Card",
    description: "Groups related content and actions on one surface.",
    bases: ["ui-sdk", "base"],
    status: "beta",
    parts: [
        {
            name: "Card",
            slot: "card",
            element: "div",
            children: ["CardHeader", "CardContent", "CardFooter"],
        },
        {
            name: "CardHeader",
            slot: "card-header",
            element: "div",
            children: ["CardTitle", "CardDescription", "CardAction"],
        },
        { name: "CardTitle", slot: "card-title", element: "div" },
        { name: "CardDescription", slot: "card-description", element: "div" },
        { name: "CardAction", slot: "card-action", element: "div" },
        { name: "CardContent", slot: "card-content", element: "div" },
        { name: "CardFooter", slot: "card-footer", element: "div" },
    ],
    props: z.object({
        size: z
            .enum(cardSizeNames)
            .default("default")
            .describe(
                "default is compact, for dashboards and lists. md gives the header and content more room.",
            ),
    }),
    configurable: [
        {
            name: "radius",
            property: "radius",
            tokens: ["rounded-lg", "rounded-xl", "rounded-2xl"],
            default: "rounded-xl",
        },
        {
            name: "shadow",
            property: "shadow",
            tokens: ["shadow-none", "shadow-xs", "shadow-sm"],
            default: "shadow-xs",
        },
    ],
    guidance: {
        useWhen: [
            "Grouping one topic's content and actions, such as a settings section or a list with its own actions.",
            "Dashboard tiles that each stand alone.",
        ],
        avoidWhen: [
            {
                when: "Separating sections on a plain page",
                instead: "spacing and a heading, or Separator",
            },
            { when: "Showing something on top of the page", instead: "Dialog or Popover" },
            { when: "Rows of data", instead: "Table, inside a Card if it needs a header" },
        ],
        rules: [
            "The header holds a CardTitle, an optional CardDescription and an optional CardAction for one icon button.",
            "Footer actions sit at the end: secondary first, the primary action last.",
            "Don't nest cards.",
        ],
    },
    examples: [
        {
            name: "With header and footer",
            description: "A titled card with actions.",
            code: '<Card><CardHeader><CardTitle>Team members</CardTitle><CardDescription>Manage who can see this project.</CardDescription></CardHeader><CardContent>…</CardContent><CardFooter className="justify-end"><Button variant="outline" size="xs">Cancel</Button><Button size="xs">Invite member</Button></CardFooter></Card>',
        },
    ],
});
