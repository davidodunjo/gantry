import * as BaseCloseButton from "@registry/bases/base/ui/close-button";
import * as BaseTooltip from "@registry/bases/base/ui/tooltip";
import * as UiSdkCloseButton from "@registry/bases/ui-sdk/ui/close-button";
import * as UiSdkTooltip from "@registry/bases/ui-sdk/ui/tooltip";
import type { closeButtonSizeNames, closeButtonThemeNames } from "@registry/styles/close-button";
import type { ComponentBase } from "@/configs/componentBases";
import type { disabledDemoStates } from "@/configs/demoOptions";
import { cn } from "@/lib/utils";

type CloseButtonDemoPreviewProps = {
    base: ComponentBase;
    size: (typeof closeButtonSizeNames)[number];
    theme: (typeof closeButtonThemeNames)[number];
    state: (typeof disabledDemoStates)[number];
};

function CloseButtonDemoPreview({ base, size, theme, state }: CloseButtonDemoPreviewProps) {
    const isBase = base === "base";
    const { CloseButton } = isBase ? BaseCloseButton : UiSdkCloseButton;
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
                    render={
                        <CloseButton size={size} theme={theme} disabled={state === "disabled"} />
                    }
                />
                <TooltipContent>Close</TooltipContent>
            </Tooltip>
        </div>
    );
}

export default CloseButtonDemoPreview;
