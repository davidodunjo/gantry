import { defineCatalogEntry } from "@registry/catalog/schema";
import { z } from "zod";

export const labelCatalogEntry = defineCatalogEntry({
    name: "label",
    title: "Label",
    description: "Names a form control, and passes a press on it to the control.",
    bases: ["ui-sdk", "base"],
    status: "beta",
    parts: [{ name: "Label", slot: "label", element: "label" }],
    props: z.object({
        htmlFor: z
            .string()
            .optional()
            .describe("The id of the control it names; not needed when it wraps the control."),
        required: z
            .boolean()
            .default(false)
            .describe("Adds an asterisk. The control still needs its own required."),
        children: z.string(),
    }),
    configurable: [],
    guidance: {
        useWhen: [
            "A bare control that is not inside a Field, such as a checkbox or radio beside its text.",
        ],
        avoidWhen: [
            {
                when: "Labelling an input, textarea or select inside a form",
                instead: "Field with FieldLabel",
            },
        ],
        rules: [
            "Every control has a label: a Label, a FieldLabel or an aria-label.",
            "Label text is 14px medium; put longer help text in FieldDescription, not in the label.",
        ],
    },
    examples: [
        {
            name: "Checkbox label",
            description: "A label pressed to toggle its checkbox.",
            code: '<div className="flex items-center gap-2">\n    <Checkbox id="terms" />\n    <Label htmlFor="terms">Accept the terms</Label>\n</div>',
        },
    ],
});
