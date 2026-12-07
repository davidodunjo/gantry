import { useState } from "react";

export const selectDemoSizes = ["default", "md", "lg"] as const;
export const selectDemoStates = ["idle", "disabled"] as const;

export const selectDemoPeople = [
    { value: "phoenix", label: "Phoenix Baker" },
    { value: "olivia", label: "Olivia Rhye" },
    { value: "lana", label: "Lana Steiner" },
    { value: "demi", label: "Demi Wilkinson" },
    { value: "candice", label: "Candice Wu" },
    { value: "natali", label: "Natali Craig" },
    { value: "drew", label: "Drew Cano" },
];

// The Select page's playground state.
export function useSelectDemo() {
    const [size, setSize] = useState<(typeof selectDemoSizes)[number]>("default");
    const [state, setState] = useState<(typeof selectDemoStates)[number]>("idle");

    return { size, setSize, state, setState };
}

export type SelectDemo = ReturnType<typeof useSelectDemo>;
