import { CloseButton as BaseCloseButton } from "@registry/bases/base/ui/close-button";
import * as BaseTooltip from "@registry/bases/base/ui/tooltip";
import { CloseButton as UiSdkCloseButton } from "@registry/bases/ui-sdk/ui/close-button";
import * as UiSdkTooltip from "@registry/bases/ui-sdk/ui/tooltip";
import type { closeButtonSizeNames, closeButtonThemeNames } from "@registry/styles/close-button";
import type { ComponentBase } from "@/configs/componentBases";
import { cn } from "@/lib/utils";

type CloseButtonDemoPreviewProps = {
    base: ComponentBase;
    size: (typeof closeButtonSizeNames)[number];
    theme: (typeof closeButtonThemeNames)[number];
    disabled: boolean;
};

function CloseButtonDemoPreview({ base, size, theme, disabled }: CloseButtonDemoPreviewProps) {
    const isBase = base === "base";
    const CloseButton = isBase ? BaseCloseButton : UiSdkCloseButton;
    const { Tooltip, TooltipContent, TooltipTrigger } = isBase ? BaseTooltip : UiSdkTooltip;

    return (
        <div
            className={cn(
                "flex items-center justify-center rounded-xl p-4",
                theme === "dark" && "bg-tooltip",
            )}
        >
            <Tooltip>
                <TooltipTrigger
                    render={<CloseButton size={size} theme={theme} disabled={disabled} />}
                />
                <TooltipContent>Close</TooltipContent>
            </Tooltip>
        </div>
    );
}

export default CloseButtonDemoPreview;
