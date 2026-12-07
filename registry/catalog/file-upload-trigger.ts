import { defineCatalogEntry } from "@registry/catalog/schema";
import { z } from "zod";

export const fileUploadTriggerCatalogEntry = defineCatalogEntry({
    name: "file-upload-trigger",
    title: "File Upload Trigger",
    description: "Opens the browser's file dialog when its child is pressed.",
    bases: ["ui-sdk", "base"],
    status: "beta",
    parts: [
        { name: "FileUploadTrigger", slot: "file-upload-trigger", element: "input", children: [] },
    ],
    props: z.object({
        accept: z.string().optional().describe('Allowed types: ".pdf,.png" or "image/*".'),
        multiple: z.boolean().default(false),
        capture: z
            .enum(["user", "environment"])
            .optional()
            .describe("Prefer the camera on phones."),
        directory: z.boolean().default(false).describe("Pick a folder instead of files."),
        children: z.any().describe("One pressable element, usually a Button."),
    }),
    configurable: [],
    guidance: {
        useWhen: ["Any button, link or icon that should pick files from the device."],
        avoidWhen: [
            { when: "A drop zone with a file list", instead: "File Upload" },
            { when: "A field that shows the chosen file name", instead: "File Input" },
        ],
        rules: [
            "Give it exactly one child. It has no look of its own.",
            "onSelect receives the FileList; check type and size yourself, accept is a hint.",
        ],
    },
    examples: [
        {
            name: "Upload button",
            description: "A button that picks images.",
            code: '<FileUploadTrigger accept="image/*" onSelect={upload}><Button variant="outline">Upload</Button></FileUploadTrigger>',
        },
    ],
});
