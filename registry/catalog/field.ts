import { defineCatalogEntry } from "@registry/catalog/schema";
import { z } from "zod";

export const fieldCatalogEntry = defineCatalogEntry({
    name: "field",
    title: "Field",
    description:
        "Connects a control to its label, description and error, and lays form fields out.",
    bases: ["ui-sdk", "base"],
    status: "beta",
    parts: [
        {
            name: "FieldGroup",
            slot: "field-group",
            element: "div",
            children: ["Field", "FieldSet", "FieldSeparator"],
        },
        {
            name: "FieldSet",
            slot: "field-set",
            element: "fieldset",
            children: ["FieldLegend", "FieldGroup", "Field"],
        },
        { name: "FieldLegend", slot: "field-legend", element: "legend" },
        {
            name: "Field",
            slot: "field",
            element: "div",
            children: ["FieldLabel", "FieldContent", "FieldDescription", "FieldError"],
        },
        {
            name: "FieldContent",
            slot: "field-content",
            element: "div",
            children: ["FieldLabel", "FieldDescription", "FieldError"],
        },
        { name: "FieldLabel", slot: "field-label", element: "label" },
        { name: "FieldTitle", slot: "field-label", element: "div" },
        { name: "FieldDescription", slot: "field-description", element: "p" },
        { name: "FieldError", slot: "field-error", element: "div" },
        { name: "FieldSeparator", slot: "field-separator", element: "div" },
    ],
    props: z.object({
        orientation: z
            .enum(["vertical", "horizontal", "responsive"])
            .default("vertical")
            .describe(
                "vertical stacks the label over the control; horizontal puts a checkbox, radio or switch beside its text.",
            ),
        disabled: z.boolean().default(false).describe("UI SDK only: disables the control inside."),
        invalid: z
            .boolean()
            .default(false)
            .describe("UI SDK only: marks the control invalid and shows FieldError."),
    }),
    configurable: [],
    guidance: {
        useWhen: [
            "Any form control that needs a visible label, a hint or an error message.",
            "Laying a form out: FieldGroup spaces fields 16px apart, FieldSet groups related ones.",
        ],
        avoidWhen: [
            { when: "A control beside its text with nothing else", instead: "Label" },
            {
                when: "The input sits next to an icon or button",
                instead: "Input Group inside the Field",
            },
        ],
        rules: [
            "On UI SDK a Field wires the label, description, error and control by itself. On Base UI set the id and htmlFor by hand.",
            "Show an error with FieldError and aria-invalid on the control, not by colour alone.",
            "Put a checkbox or radio first in a horizontal Field, then FieldContent with its label and description.",
        ],
    },
    examples: [
        {
            name: "Email field",
            description: "A vertical field with a hint.",
            code: '<Field>\n    <FieldLabel>Email</FieldLabel>\n    <Input type="email" />\n    <FieldDescription>We will only use it to sign you in.</FieldDescription>\n</Field>',
        },
    ],
});
