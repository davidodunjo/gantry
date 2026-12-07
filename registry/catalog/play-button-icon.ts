import { defineCatalogEntry } from "@registry/catalog/schema";
import { z } from "zod";

export const playButtonIconCatalogEntry = defineCatalogEntry({
    name: "play-button-icon",
    title: "Play Button Icon",
    description:
        "A frosted circle with a play or pause glyph, for the middle of a video or audio card.",
    bases: ["ui-sdk", "base"],
    status: "beta",
    parts: [{ name: "PlayButtonIcon", slot: "play-button-icon", element: "div", children: [] }],
    props: z.object({
        isPlaying: z.boolean().default(false).describe("Shows pause instead of play."),
    }),
    configurable: [],
    guidance: {
        useWhen: ["Over a video thumbnail or an audio cover, inside the button that plays it."],
        avoidWhen: [
            { when: "A normal icon button", instead: "Button Utility or Button with size icon" },
        ],
        rules: [
            "It is only a picture: put it inside a Button or link and give that an aria-label.",
            "Add `group` to that button so the icon brightens when the whole thumbnail is hovered.",
            "It needs an image or dark surface behind it to show the blur.",
        ],
    },
    examples: [
        {
            name: "Video thumbnail",
            description: "A play button over a thumbnail.",
            code: '<button className="group relative" aria-label="Play video"><img src={poster} alt="" /><PlayButtonIcon className="absolute inset-0 m-auto" /></button>',
        },
    ],
});
