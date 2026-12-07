import * as BaseToggle from "@registry/bases/base/ui/toggle";
import * as BaseTooltip from "@registry/bases/base/ui/tooltip";
import * as UiSdkToggle from "@registry/bases/ui-sdk/ui/toggle";
import * as UiSdkTooltip from "@registry/bases/ui-sdk/ui/tooltip";
import type { ToggleSize, ToggleVariant } from "@registry/styles/toggle";
import { Star01 } from "@untitledui/icons";
import type { ComponentBase } from "@/configs/componentBases";
import type { disabledDemoStates } from "@/configs/demoOptions";

export const toggleDemoContents = ["icon", "label"] as const;

type ToggleDemoPreviewProps = {
    base: ComponentBase;
    variant: ToggleVariant;
    size: ToggleSize;
    content: (typeof toggleDemoContents)[number];
    state: (typeof disabledDemoStates)[number];
};

function ToggleDemoPreview({ base, variant, size, content, state }: ToggleDemoPreviewProps) {
    const { Toggle } = base === "base" ? BaseToggle : UiSdkToggle;
    const { Tooltip, TooltipContent, TooltipTrigger } =
        base === "base" ? BaseTooltip : UiSdkTooltip;
    const disabled = state === "disabled";

    if (content === "label") {
        return (
            <Toggle variant={variant} size={size} disabled={disabled}>
                <Star01 data-icon="inline-start" />
                Star
            </Toggle>
        );
    }

    return (
        <Tooltip>
            <TooltipTrigger
                render={
                    <Toggle variant={variant} size={size} disabled={disabled} aria-label="Star" />
                }
            >
                <Star01 />
            </TooltipTrigger>
            <TooltipContent>Star</TooltipContent>
        </Tooltip>
    );
}

export default ToggleDemoPreview;
