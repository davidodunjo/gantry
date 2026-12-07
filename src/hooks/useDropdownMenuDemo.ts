import { useState } from "react";

export const dropdownMenuDemoContents = ["actions", "checkboxes", "radios"] as const;

// The Dropdown Menu page's playground state.
export function useDropdownMenuDemo() {
    const [content, setContent] = useState<(typeof dropdownMenuDemoContents)[number]>("actions");
    const [showStatusBar, setShowStatusBar] = useState(true);
    const [showActivity, setShowActivity] = useState(false);
    const [position, setPosition] = useState("bottom");

    return {
        content,
        setContent,
        showStatusBar,
        setShowStatusBar,
        showActivity,
        setShowActivity,
        position,
        setPosition,
    };
}

export type DropdownMenuDemo = ReturnType<typeof useDropdownMenuDemo>;
