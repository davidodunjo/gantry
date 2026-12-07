import { defineCatalogEntry } from "@registry/catalog/schema";
import { qrCodeSizeNames } from "@registry/styles/qr-code";
import { z } from "zod";

export const qrCodeCatalogEntry = defineCatalogEntry({
    name: "qr-code",
    title: "QR Code",
    description: "Encodes a link or text as a QR code inside corner marks.",
    bases: ["ui-sdk", "base"],
    status: "beta",
    parts: [
        { name: "QRCode", slot: "qr-code", element: "div", children: [] },
        { name: "QRCodeScan", slot: "qr-code-scan", element: "div", children: [] },
    ],
    props: z.object({
        value: z.string().describe("The text or URL to encode."),
        size: z.enum(qrCodeSizeNames).default("default").describe("96px or 128px, plus padding."),
        options: z
            .any()
            .optional()
            .describe("qr-code-styling options: dot shapes, colours, a centre image."),
    }),
    configurable: [],
    guidance: {
        useWhen: ["Handing a link to a phone: sign-in with a device, sharing, two-factor setup."],
        avoidWhen: [{ when: "The user is already on a phone", instead: "A link or Button" }],
        rules: [
            "It stays dark on white in both themes so scanners can read it; keep its contrast if you set options.",
            "Put QRCodeScan inside a relatively positioned wrapper to show a scanning state.",
        ],
    },
    examples: [
        {
            name: "Link",
            description: "A code for a URL.",
            code: '<QRCode value="https://example.com" size="md" />',
        },
    ],
});
