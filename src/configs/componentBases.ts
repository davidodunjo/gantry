export const componentBases = ["ui-sdk", "base"] as const;

export type ComponentBase = (typeof componentBases)[number];

// Every component route validates its search with this, so `?base=base` is typed and anything else falls back to UI SDK.
export function validateBaseSearch(search: Record<string, unknown>): { base?: "base" } {
    return search.base === "base" ? { base: "base" } : {};
}
