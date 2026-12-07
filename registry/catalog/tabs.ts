import { defineCatalogEntry } from "@registry/catalog/schema";
import { tabsSizeNames, tabsVariantNames } from "@registry/styles/tabs";
import { z } from "zod";

export const tabsCatalogEntry = defineCatalogEntry({
    name: "tabs",
    title: "Tabs",
    description: "Switches between related panels that share the same space.",
    bases: ["ui-sdk", "base"],
    status: "beta",
    parts: [
        { name: "Tabs", slot: "tabs", element: "div", children: ["TabsList", "TabsContent"] },
        { name: "TabsList", slot: "tabs-list", element: "div", children: ["TabsTrigger"] },
        { name: "TabsTrigger", slot: "tabs-trigger", element: "button" },
        { name: "TabsContent", slot: "tabs-content", element: "div" },
    ],
    props: z.object({
        variant: z
            .enum(tabsVariantNames)
            .default("default")
            .describe("On TabsList. default is a raised well, line is an underline."),
        size: z.enum(tabsSizeNames).default("default").describe("On TabsList. 14px or 16px type."),
        orientation: z.enum(["horizontal", "vertical"]).default("horizontal"),
        value: z.string().optional(),
        defaultValue: z.string().optional(),
        onValueChange: z.function().optional(),
    }),
    configurable: [],
    guidance: {
        useWhen: ["Several views that share one space, like settings sections."],
        avoidWhen: [
            { when: "Pages with their own URL", instead: "Navigation Menu" },
            { when: "Show or hide a single panel", instead: "Collapsible" },
        ],
        rules: [
            "Give every TabsTrigger and its TabsContent the same value, and the list an aria-label.",
            "Arrow keys move focus; Enter or Space selects (Untitled's behaviour).",
        ],
    },
    examples: [
        {
            name: "Settings",
            description: "Two tabs.",
            code: '<Tabs defaultValue="account">\n    <TabsList aria-label="Settings">\n        <TabsTrigger value="account">Account</TabsTrigger>\n        <TabsTrigger value="password">Password</TabsTrigger>\n    </TabsList>\n    <TabsContent value="account">Manage your profile.</TabsContent>\n    <TabsContent value="password">Choose a new password.</TabsContent>\n</Tabs>',
        },
    ],
});
