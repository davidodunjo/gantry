import { defineCatalogEntry } from "@registry/catalog/schema";
import { z } from "zod";

export const carouselCatalogEntry = defineCatalogEntry({
    name: "carousel",
    title: "Carousel",
    description:
        "Pages through slides one view at a time, by swipe, arrow buttons, dots or arrow keys.",
    bases: ["ui-sdk", "base"],
    status: "beta",
    parts: [
        {
            name: "Carousel",
            slot: "carousel",
            element: "div",
            children: ["CarouselContent", "CarouselPrevious", "CarouselNext", "CarouselIndicators"],
        },
        {
            name: "CarouselContent",
            slot: "carousel-content",
            element: "div",
            children: ["CarouselItem"],
        },
        { name: "CarouselItem", slot: "carousel-item", element: "div" },
        { name: "CarouselPrevious", slot: "carousel-previous", element: "button", children: [] },
        { name: "CarouselNext", slot: "carousel-next", element: "button", children: [] },
        {
            name: "CarouselIndicators",
            slot: "carousel-indicator-group",
            element: "div",
            children: [],
        },
    ],
    props: z.object({
        orientation: z.enum(["horizontal", "vertical"]).default("horizontal"),
        "aria-label": z.string().describe("Names the carousel, such as Featured products."),
        count: z.number().int().optional().describe("On CarouselIndicators: the number of slides."),
    }),
    configurable: [
        {
            name: "radius",
            property: "radius",
            tokens: ["rounded-lg", "rounded-xl", "rounded-2xl"],
            default: "rounded-xl",
        },
    ],
    guidance: {
        useWhen: [
            "A few related pictures or cards where one is enough to see at a time.",
            "Narrow spaces, such as a phone, where a row would not fit.",
        ],
        avoidWhen: [
            {
                when: "Content people must all see, or compare side by side",
                instead: "A grid or Table",
            },
            { when: "Steps in a flow", instead: "Tabs or a stepper" },
        ],
        rules: [
            "Always set aria-label on Carousel; slides announce themselves as 2 of 5.",
            "Vertical needs a fixed height on Carousel.",
            "Do not autoplay important content. UI SDK's version offers loop, autoplay and drag; Base UI's scrolls and snaps natively only.",
        ],
    },
    examples: [
        {
            name: "Photos",
            description: "Slides with arrows and dots.",
            code: '<Carousel aria-label="Photos"><CarouselContent><CarouselItem>One</CarouselItem><CarouselItem>Two</CarouselItem></CarouselContent><CarouselPrevious /><CarouselNext /><CarouselIndicators count={2} /></Carousel>',
        },
    ],
});
