import { defineCatalogEntry } from "@registry/catalog/schema";
import { inputSizeNames } from "@registry/styles/input";
import { z } from "zod";

export const inputCatalogEntry = defineCatalogEntry({
    name: "input",
    title: "Input",
    description: "Enters a single line of text, such as a name, an email address or a search.",
    bases: ["ui-sdk", "base"],
    status: "beta",
    parts: [{ name: "Input", slot: "input", element: "input" }],
    props: z.object({
        size: z
            .enum(inputSizeNames)
            .default("default")
            .describe("Heights are 36, 40 and 44px, matching Select."),
        type: z
            .string()
            .default("text")
            .describe("The native input type: text, email, password, search."),
        placeholder: z.string().optional(),
        value: z.string().optional(),
        defaultValue: z.string().optional(),
        disabled: z.boolean().default(false),
        "aria-invalid": z.boolean().optional().describe("Shows the red invalid ring."),
    }),
    configurable: [
        {
            name: "radius",
            property: "radius",
            tokens: ["rounded-md", "rounded-lg", "rounded-xl"],
            default: "rounded-lg",
        },
        {
            name: "shadow",
            property: "shadow",
            tokens: ["shadow-none", "shadow-xs"],
            default: "shadow-xs",
        },
    ],
    guidance: {
        useWhen: [
            "One line of free text.",
            "A form value that the browser can autofill or validate.",
        ],
        avoidWhen: [
            { when: "Several lines of text", instead: "Textarea" },
            { when: "An icon, prefix, suffix or action sits in the field", instead: "Input Group" },
            { when: "A one-time code", instead: "Input OTP" },
            { when: "One value from a list", instead: "Select, Combobox or Native Select" },
        ],
        rules: [
            "Give it a visible Label in a Field, or an aria-label.",
            "Set aria-invalid, or invalid on the Field, and show a FieldError; never colour alone.",
        ],
    },
    examples: [
        {
            name: "Email",
            description: "A labelled email input.",
            code: '<Field>\n    <FieldLabel>Email</FieldLabel>\n    <Input type="email" placeholder="olivia@marklite.com" />\n</Field>',
        },
    ],
});
