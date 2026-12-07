import { defineCatalogEntry } from "@registry/catalog/schema";
import { avatarSizeNames } from "@registry/styles/avatar";
import { z } from "zod";

export const avatarCatalogEntry = defineCatalogEntry({
    name: "avatar",
    title: "Avatar",
    description: "Shows a person or team as a photo, with initials or an icon until it loads.",
    bases: ["ui-sdk", "base"],
    status: "beta",
    parts: [
        {
            name: "Avatar",
            slot: "avatar",
            element: "span",
            children: ["AvatarImage", "AvatarFallback", "AvatarBadge"],
        },
        { name: "AvatarImage", slot: "avatar-image", element: "img", children: [] },
        { name: "AvatarFallback", slot: "avatar-fallback", element: "span" },
        { name: "AvatarBadge", slot: "avatar-badge", element: "span" },
        {
            name: "AvatarGroup",
            slot: "avatar-group",
            element: "div",
            children: ["Avatar", "AvatarGroupCount"],
        },
        { name: "AvatarGroupCount", slot: "avatar-group-count", element: "div" },
    ],
    props: z.object({
        size: z
            .enum(avatarSizeNames)
            .default("default")
            .describe("24, 32, 40, 48, 56 and 64px. default is 32px."),
    }),
    configurable: [],
    guidance: {
        useWhen: [
            "Showing who wrote, owns or is assigned something.",
            "A stack of people, with AvatarGroup and a +N count.",
        ],
        avoidWhen: [
            { when: "The picture is not a person or team", instead: "an img, or Aspect Ratio" },
            { when: "Showing only a status", instead: "Badge" },
        ],
        rules: [
            "Always give AvatarFallback initials or an icon; it shows while the photo loads and if it fails.",
            "Give AvatarImage an alt with the person's name.",
            "AvatarBadge status is online or offline; one dot per avatar.",
        ],
    },
    examples: [
        {
            name: "Photo with initials",
            description: "The initials show until the photo loads.",
            code: '<Avatar size="md">\n    <AvatarImage src="/olivia.jpg" alt="Olivia Rhye" />\n    <AvatarFallback>OR</AvatarFallback>\n</Avatar>',
        },
        {
            name: "Online",
            description: "A green status dot.",
            code: '<Avatar>\n    <AvatarFallback>OR</AvatarFallback>\n    <AvatarBadge status="online" />\n</Avatar>',
        },
    ],
});
