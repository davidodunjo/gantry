import { defineCatalogEntry } from "@registry/catalog/schema";
import { z } from "zod";

export const fileUploadCatalogEntry = defineCatalogEntry({
    name: "file-upload",
    title: "File Upload",
    description:
        "A drop zone that takes files by drag or click, and a list that shows each one's progress.",
    bases: ["ui-sdk", "base"],
    status: "beta",
    parts: [
        {
            name: "FileUpload",
            slot: "file-upload",
            element: "div",
            children: ["FileUploadDropZone", "FileUploadList"],
        },
        { name: "FileUploadDropZone", slot: "file-upload-dropzone", element: "div", children: [] },
        {
            name: "FileUploadList",
            slot: "file-upload-list",
            element: "ul",
            children: ["FileUploadItem"],
        },
        { name: "FileUploadItem", slot: "file-upload-item", element: "li", children: [] },
    ],
    props: z.object({
        hint: z.string().optional().describe("On the drop zone: what can be dropped."),
        accept: z.string().optional().describe("On the drop zone: MIME types or extensions."),
        multiple: z.boolean().default(true).describe("On the drop zone."),
        maxSize: z.number().optional().describe("On the drop zone: bytes per file."),
        disabled: z.boolean().default(false).describe("On the drop zone."),
        variant: z
            .enum(["bar", "fill"])
            .default("bar")
            .describe("On an item: a bar under the name, or the item filling as it uploads."),
        progress: z.number().min(0).max(100).describe("On an item."),
        failed: z.boolean().default(false).describe("On an item: red ring and Try again."),
    }),
    configurable: [],
    guidance: {
        useWhen: [
            "Uploading several files at once, or one large file whose progress matters.",
            "A page whose job is receiving files, such as an import or a media library.",
        ],
        avoidWhen: [
            { when: "One file inside a form row", instead: "File Input" },
            { when: "Showing files already stored", instead: "Item or Table" },
        ],
        rules: [
            "The drop zone refuses files itself (accept, maxSize) and tells you through callbacks.",
            "Sending is yours: add an item on onDropFiles and move its progress as bytes go out.",
            "Say the accepted types and limit in hint; it turns red after a refusal.",
        ],
    },
    examples: [
        {
            name: "Images",
            description: "A drop zone and one uploading file.",
            code: '<FileUpload><FileUploadDropZone accept="image/*" /><FileUploadList><FileUploadItem name="photo.png" size={204800} progress={40} /></FileUploadList></FileUpload>',
        },
    ],
});
