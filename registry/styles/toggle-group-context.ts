import type { ToggleSize, ToggleVariant } from "@registry/styles/toggle";
import { createContext } from "react";

// What a Toggle Group hands its items, so they match without repeating the props.
export const ToggleGroupContext = createContext<{ variant: ToggleVariant; size: ToggleSize }>({
    variant: "default",
    size: "default",
});
