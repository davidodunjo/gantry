import { useSearch } from "@tanstack/react-router";
import type { ComponentBase } from "@/configs/componentBases";

export function useComponentBase(): ComponentBase {
    const { base } = useSearch({ strict: false });

    return base === "base" ? "base" : "ui-sdk";
}
