import { useState } from "react";

export const dialogDemoFooters = ["actions", "none"] as const;
export const dialogDemoCloseButtons = ["shown", "hidden"] as const;

export function useDialogDemo() {
    const [footer, setFooter] = useState<(typeof dialogDemoFooters)[number]>("actions");
    const [closeButton, setCloseButton] =
        useState<(typeof dialogDemoCloseButtons)[number]>("shown");

    return { footer, setFooter, closeButton, setCloseButton };
}

export type DialogDemo = ReturnType<typeof useDialogDemo>;
