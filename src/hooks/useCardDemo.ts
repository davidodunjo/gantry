import { useState } from "react";

export const cardDemoSizes = ["default", "md"] as const;
export const cardDemoHeaders = ["title", "description", "action"] as const;
export const cardDemoFooters = ["none", "actions"] as const;

// The Card page's playground state.
export function useCardDemo() {
    const [size, setSize] = useState<(typeof cardDemoSizes)[number]>("default");
    const [header, setHeader] = useState<(typeof cardDemoHeaders)[number]>("description");
    const [footer, setFooter] = useState<(typeof cardDemoFooters)[number]>("actions");

    return { size, setSize, header, setHeader, footer, setFooter };
}

export type CardDemo = ReturnType<typeof useCardDemo>;
