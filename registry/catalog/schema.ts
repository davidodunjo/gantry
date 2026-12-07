import type { z } from "zod";

export type CatalogBase = "ui-sdk" | "base";

export type CatalogPart = {
    name: string;
    slot: string;
    element: string;
    children?: readonly string[];
};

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
    props: Props;
    configurable: readonly CatalogConfigurable[];
    guidance: CatalogGuidance;
    examples: readonly CatalogExample[];
};

export function defineCatalogEntry<Props extends z.ZodObject>(entry: CatalogEntry<Props>) {
    return entry;
}
