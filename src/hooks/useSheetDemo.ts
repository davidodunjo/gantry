import { useState } from "react";

export const sheetDemoSides = ["right", "left", "top", "bottom"] as const;

// The Sheet page's playground state.
export function useSheetDemo() {
    const [side, setSide] = useState<(typeof sheetDemoSides)[number]>("right");

    return { side, setSide };
}

export type SheetDemo = ReturnType<typeof useSheetDemo>;
