import { defineCatalogEntry } from "@registry/catalog/schema";
import { inputOtpSizeNames } from "@registry/styles/input-otp";
import { z } from "zod";

export const inputOtpCatalogEntry = defineCatalogEntry({
    name: "input-otp",
    title: "Input OTP",
    description: "Enters a one-time code, one character per box, with paste and autofill.",
    bases: ["ui-sdk", "base"],
    status: "beta",
    parts: [
        {
            name: "InputOTP",
            slot: "input-otp",
            element: "div",
            children: ["InputOTPGroup", "InputOTPSeparator"],
        },
        {
            name: "InputOTPGroup",
            slot: "input-otp-group",
            element: "div",
            children: ["InputOTPSlot"],
        },
        { name: "InputOTPSlot", slot: "input-otp-slot", element: "div" },
        { name: "InputOTPSeparator", slot: "input-otp-separator", element: "div" },
    ],
    props: z.object({
        maxLength: z
            .number()
            .default(6)
            .describe("How many characters the code has; the slots must add up to it."),
        size: z
            .enum(inputOtpSizeNames)
            .default("default")
            .describe(
                "default, md and lg are 36, 40 and 44px boxes; xl is 64px and fits four digits on a phone.",
            ),
        pattern: z
            .enum(["digits", "letters", "alphanumeric"])
            .default("digits")
            .describe("Which characters it accepts, and the keyboard a phone shows."),
        invalid: z.boolean().default(false),
        disabled: z.boolean().default(false),
        onChange: z.function().optional().describe("Called with the code so far."),
        onComplete: z
            .function()
            .optional()
            .describe("Called with the code once every box is filled."),
    }),
    configurable: [
        {
            name: "radius",
            property: "radius",
            tokens: ["rounded-lg", "rounded-xl"],
            default: "rounded-lg",
        },
    ],
    guidance: {
        useWhen: ["A short code sent by text or email: sign-in, verification, confirmation."],
        avoidWhen: [
            { when: "A code longer than eight characters, or a licence key", instead: "Input" },
            { when: "A password that must stay hidden", instead: "Input with type=password" },
        ],
        rules: [
            "Give it an aria-label or put it in a Field with a FieldLabel.",
            "Pasted and autofilled codes fill every box; submit from onComplete rather than adding a button for the code alone.",
            "The xl size takes four digits on a phone, not six.",
        ],
    },
    examples: [
        {
            name: "Six digits",
            description: "Two groups of three with a dash.",
            code: '<InputOTP maxLength={6} aria-label="Verification code">\n    <InputOTPGroup>\n        <InputOTPSlot index={0} />\n        <InputOTPSlot index={1} />\n        <InputOTPSlot index={2} />\n    </InputOTPGroup>\n    <InputOTPSeparator />\n    <InputOTPGroup>\n        <InputOTPSlot index={3} />\n        <InputOTPSlot index={4} />\n        <InputOTPSlot index={5} />\n    </InputOTPGroup>\n</InputOTP>',
        },
    ],
});
