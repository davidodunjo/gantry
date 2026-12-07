import { defineCatalogEntry } from "@registry/catalog/schema";
import { fileInputSizeNames } from "@registry/styles/file-input";
import { z } from "zod";

export const fileInputCatalogEntry = defineCatalogEntry({
    name: "file-input",
    title: "File Input",
    description:
        "A field that shows the chosen file names, with a button that opens the file picker.",
    bases: ["ui-sdk", "base"],
    status: "beta",
    parts: [
        { name: "FileInput", slot: "file-input", element: "div", children: [] },
        { name: "FileInputField", slot: "file-input-field", element: "input" },
        { name: "FileInputButton", slot: "file-input-button", element: "button" },
    ],
    props: z.object({
        size: z.enum(fileInputSizeNames).default("default").describe("36, 40 or 44px."),
        placeholder: z.string().default("Choose a file"),
        buttonText: z.string().default("Upload"),
        accept: z.string().optional().describe("MIME types or extensions, such as image/*,.pdf."),
        multiple: z.boolean().default(false),
        loading: z.boolean().default(false).describe("A spinner in the field."),
        disabled: z.boolean().default(false),
        name: z.string().optional().describe("The native file input's name, for forms."),
        onFilesChange: z.function().optional(),
        "aria-invalid": z.boolean().optional(),
    }),
    configurable: [
        {
            name: "radius",
            property: "radius",
            tokens: ["rounded-md", "rounded-lg", "rounded-xl"],
            default: "rounded-lg",
        },
    ],
    guidance: {
        useWhen: [
            "A form field that takes one or a few files, beside other fields.",
            "A profile picture, resume or attachment with no preview.",
        ],
        avoidWhen: [
            { when: "Dropping many files with progress", instead: "File Upload" },
            { when: "Text the user types", instead: "Input" },
        ],
        rules: [
            "Label it with a Label or aria-label; the field is read-only, so type is not an option.",
            "Say the accepted types in the placeholder or a hint under it.",
            "Uploading is up to your app: use onFilesChange, then set loading while it runs.",
        ],
    },
    examples: [
        {
            name: "Resume",
            description: "One PDF.",
            code: '<FileInput aria-label="Resume" accept=".pdf" placeholder="Choose a PDF" />',
        },
    ],
});
