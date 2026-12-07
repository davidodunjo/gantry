import { useState } from "react";

export const drawerDemoDirections = ["down", "right", "left", "up"] as const;

// The Drawer page's playground state.
export function useDrawerDemo() {
    const [direction, setDirection] = useState<(typeof drawerDemoDirections)[number]>("down");

    return { direction, setDirection };
}

export type DrawerDemo = ReturnType<typeof useDrawerDemo>;
