import * as BaseButton from "@registry/bases/base/ui/button";
import * as BaseTooltip from "@registry/bases/base/ui/tooltip";
import * as UiSdkButton from "@registry/bases/ui-sdk/ui/button";
import * as UiSdkTooltip from "@registry/bases/ui-sdk/ui/tooltip";
import { HelpCircle } from "@untitledui/icons";
import type { ComponentBase } from "@/configs/componentBases";
import type { demoSides } from "@/configs/demoOptions";

type TooltipDemoPreviewProps = {
    base: ComponentBase;
    side: (typeof demoSides)[number];
};

function TooltipDemoPreview({ base, side }: TooltipDemoPreviewProps) {
    const { Tooltip, TooltipContent, TooltipTrigger } =
        base === "base" ? BaseTooltip : UiSdkTooltip;
    const { Button } = base === "base" ? BaseButton : UiSdkButton;

    return (
        <Tooltip>
            <TooltipTrigger render={<Button variant="ghost" size="icon" aria-label="Help" />}>
                <HelpCircle />
            </TooltipTrigger>
            <TooltipContent side={side}>This is a tooltip</TooltipContent>
        </Tooltip>
    );
}

export default TooltipDemoPreview;
