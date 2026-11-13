import { createFileRoute } from "@tanstack/react-router";
import FoundationPage from "@/components/FoundationPage";
import PrincipleItem from "@/components/principles/PrincipleItem";

const principles = [
    {
        title: "shadcn's API, Untitled's look.",
        body: "Gantry keeps shadcn's exports, part names and data-slot values, so anything written for shadcn works here. It takes its measurements, rings, shadows and type from Untitled UI. When the two differ in a small way, Gantry picks the more polished result.",
        practices: [
            "Copy the component API from shadcn and the visuals from Untitled, never the other way round.",
            "Name sizes from Untitled's smallest up: default, md, lg, xl. There is no sm.",
            "Write down every difference from shadcn in the component's spec.",
        ],
    },
    {
        title: "Restraint is the polish.",
        body: "Premium comes from what is left out. One color, two weights, quiet shadows and short captions. Every example on a page has to earn its place, and so does every prop.",
        practices: [
            "Use the foreground and its tints. There are no brand or status hues except destructive.",
            "Use weights 400 and 500. Never semibold.",
            "Remove an example, control or caption that does not teach something new.",
        ],
    },
    {
        title: "Motion explains change.",
        body: "Movement shows that something changed and where it went. A value that changes animates to its new state instead of snapping. Nothing moves on its own, and nothing opens until someone asks.",
        practices: [
            "Animate changing values with a spring, as Progress, Slider and Tabs do.",
            "Keep hover, focus and ring changes at 100ms, linear. They are feedback, not motion.",
            "Keep popups closed until the user hovers or clicks.",
        ],
    },
    {
        title: "One surface language.",
        body: "Every surface is raised, flat or floating, and each has one recipe. Edges are inset rings, not borders, so a card, a field and a button read as one family.",
        practices: [
            "Raised: bg-card, ring-input and the skeuomorphic shadow.",
            "Flat: bg-card and ring-border, inside something raised.",
            "Floating: bg-popover, ring-border and shadow-lg, for anything above the page.",
        ],
    },
    {
        title: "Works everywhere, for everyone.",
        body: "A component is not finished until it works on a phone, with a keyboard, with a screen reader and in dark mode. These are part of the definition of done, not extras.",
        practices: [
            "No horizontal page scroll at 375px.",
            "Every interactive part takes keyboard focus and shows a 2px outline.",
            "Every state is checked in light and dark.",
        ],
    },
    {
        title: "Built for people and agents.",
        body: "Each component has two readers. People get a playground to see and try it. Agents get a full Markdown spec with the API, the rules and the source, so they can build with Gantry without guessing.",
        practices: [
            "Keep component pages to the playground and the install command.",
            "Put API tables, anatomy and rules in the .md spec, never on the page.",
            "Take props from the real types and source, never from memory.",
        ],
    },
    {
        title: "You own the code.",
        body: "Components install into your project as source, the shadcn way. There is no runtime package to upgrade around. Read it, change it, and make it yours.",
        practices: [
            "Add a dependency only when it earns its weight, and prefer Base UI first.",
            "Keep each component in one file a person can read top to bottom.",
        ],
    },
] as const;

export const Route = createFileRoute("/_docs/principles")({ component: PrinciplesPage });

function PrinciplesPage() {
    return (
        <FoundationPage
            title="Principles"
            description="shadcn is the foundation. Gantry is the design system. These are the decisions that make it one."
        >
            <ol className="mt-12">
                {principles.map((principle, index) => (
                    <PrincipleItem
                        key={principle.title}
                        number={index + 1}
                        title={principle.title}
                        body={principle.body}
                        practices={principle.practices}
                    />
                ))}
            </ol>
        </FoundationPage>
    );
}
