export const componentBases = ["ui-sdk", "base"] as const;

export type ComponentBase = (typeof componentBases)[number];

export function validateBaseSearch(search: Record<string, unknown>): { base?: "base" } {
    return search.base === "base" ? { base: "base" } : {};
}
