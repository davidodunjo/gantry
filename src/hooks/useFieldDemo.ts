import { useState } from "react";

export const fieldDemoStates = ["idle", "disabled", "invalid"] as const;

export function useFieldDemo<Size extends string>(initialSize: Size) {
    const [size, setSize] = useState<Size>(initialSize);
    const [state, setState] = useState<(typeof fieldDemoStates)[number]>("idle");

    return { size, setSize, state, setState };
}

export type FieldDemo<Size extends string> = ReturnType<typeof useFieldDemo<Size>>;
