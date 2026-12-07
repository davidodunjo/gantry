import { defineCatalogEntry } from "@registry/catalog/schema";
import { attachmentVariantNames } from "@registry/styles/attachment";
import { z } from "zod";

export const attachmentCatalogEntry = defineCatalogEntry({
    name: "attachment",
    title: "Attachment",
    description: "A file chip: a tile with an icon or picture, a name, a size and a remove action.",
    bases: ["ui-sdk", "base"],
    status: "beta",
    parts: [
        {
            name: "Attachment",
            slot: "attachment",
            element: "div",
            children: [
                "AttachmentIcon",
                "AttachmentContent",
                "AttachmentRemove",
                "AttachmentProgress",
            ],
        },
        { name: "AttachmentIcon", slot: "attachment-icon", element: "div" },
        {
            name: "AttachmentContent",
            slot: "attachment-content",
            element: "div",
            children: ["AttachmentName", "AttachmentMeta"],
        },
        { name: "AttachmentName", slot: "attachment-name", element: "span", children: [] },
        { name: "AttachmentMeta", slot: "attachment-meta", element: "span", children: [] },
        { name: "AttachmentRemove", slot: "attachment-remove", element: "button" },
        { name: "AttachmentProgress", slot: "attachment-progress", element: "div", children: [] },
    ],
    props: z.object({
        variant: z
            .enum(attachmentVariantNames)
            .default("default")
            .describe("Bordered surface, or filled to sit inside a bubble or the composer."),
        render: z
            .custom<unknown>()
            .optional()
            .describe('Pass <a href="/f" /> through the parent to make the chip a link.'),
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
            "Files sent with a message or waiting in a composer.",
            "A short row of attached documents or images.",
        ],
        avoidWhen: [
            { when: "Dropping and uploading files", instead: "File Upload" },
            { when: "Picking a file in a form", instead: "File Input" },
        ],
        rules: [
            "AttachmentRemove carries its own Tooltip; give it a label that names the file.",
            "Show AttachmentProgress only while uploading, then drop it.",
            "Put an Untitled file icon or an <img> in AttachmentIcon.",
        ],
    },
    examples: [
        {
            name: "Document",
            description: "A file with a size and a remove action.",
            code: '<Attachment><AttachmentIcon><File05 /></AttachmentIcon><AttachmentContent><AttachmentName>Q3 report.pdf</AttachmentName><AttachmentMeta>2.4 MB</AttachmentMeta></AttachmentContent><AttachmentRemove label="Remove Q3 report.pdf" /></Attachment>',
        },
    ],
});
