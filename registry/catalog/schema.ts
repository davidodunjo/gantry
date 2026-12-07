// The shape every Gantry catalog entry follows. The catalog is the one machine-readable source
// that the A2UI catalog, spec markdown, playground controls, config panel and skill references
// are generated from, so each field answers a question one of them asks.
import type { z } from "zod";

export type CatalogBase = "ui-sdk" | "base";

export type CatalogPart = {
    // The export name, such as "CardHeader".
    name: string;
    // Its data-slot value, which styling, tests and agents find it by.
    slot: string;
    // The element it renders by default.
    element: string;
    // The parts allowed directly inside it. Empty means free content.
    children?: readonly string[];
};

// A value the config panel may change, always chosen from Gantry's token scale.
export type CatalogConfigurable = {
    name: string;
    property: "radius" | "shadow" | "motion";
    tokens: readonly string[];
    default: string;
};

export type CatalogGuidance = {
    useWhen: readonly string[];
    avoidWhen: readonly { when: string; instead: string }[];
    rules: readonly string[];
};

export type CatalogExample = {
    name: string;
    description: string;
    code: string;
};

export type CatalogEntry<Props extends z.ZodObject = z.ZodObject> = {
    name: string;
    title: string;
    description: string;
    bases: readonly CatalogBase[];
    status: "beta" | "stable";
    parts: readonly CatalogPart[];
    // The root part's props, with types, defaults and descriptions. A2UI's schema comes from z.toJSONSchema.
    props: Props;
    configurable: readonly CatalogConfigurable[];
    guidance: CatalogGuidance;
    examples: readonly CatalogExample[];
};

export function defineCatalogEntry<Props extends z.ZodObject>(entry: CatalogEntry<Props>) {
    return entry;
}
