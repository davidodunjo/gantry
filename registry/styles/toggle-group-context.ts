import type { ToggleSize, ToggleVariant } from "@registry/styles/toggle";
import { createContext } from "react";

export const ToggleGroupContext = createContext<{ variant: ToggleVariant; size: ToggleSize }>({
    variant: "default",
    size: "default",
});
