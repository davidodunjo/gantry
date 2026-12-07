import * as BaseToggleGroup from "@registry/bases/base/ui/toggle-group";
import * as BaseTooltip from "@registry/bases/base/ui/tooltip";
import * as UiSdkToggleGroup from "@registry/bases/ui-sdk/ui/toggle-group";
import * as UiSdkTooltip from "@registry/bases/ui-sdk/ui/tooltip";
import type { ToggleSize, ToggleVariant } from "@registry/styles/toggle";
import { Bold01, Italic01, Underline01 } from "@untitledui/icons";
import type { toggleDemoContents } from "@/components/toggle-demo/ToggleDemoPreview";
import type { ComponentBase } from "@/configs/componentBases";
import type { disabledDemoStates } from "@/configs/demoOptions";

export const toggleGroupDemoSelections = ["multiple", "single"] as const;
export const toggleGroupDemoSpacings = ["apart", "joined"] as const;

type ToggleGroupDemoPreviewProps = {
    base: ComponentBase;
    variant: ToggleVariant;
    size: ToggleSize;
    content: (typeof toggleDemoContents)[number];
    selection: (typeof toggleGroupDemoSelections)[number];
    spacing: (typeof toggleGroupDemoSpacings)[number];
    state: (typeof disabledDemoStates)[number];
};

const formats = [
    { value: "bold", label: "Bold", Icon: Bold01 },
    { value: "italic", label: "Italic", Icon: Italic01 },
    { value: "underline", label: "Underline", Icon: Underline01 },
] as const;

function ToggleGroupDemoPreview({
    base,
    variant,
    size,
    content,
    selection,
    spacing,
    state,
}: ToggleGroupDemoPreviewProps) {
    const { ToggleGroup, ToggleGroupItem } = base === "base" ? BaseToggleGroup : UiSdkToggleGroup;
    const { Tooltip, TooltipContent, TooltipTrigger } =
        base === "base" ? BaseTooltip : UiSdkTooltip;

    return (
        <ToggleGroup
            multiple={selection === "multiple"}
            variant={variant}
            size={size}
            spacing={spacing === "joined" ? 0 : 1}
            disabled={state === "disabled"}
            aria-label="Text formatting"
            defaultValue={["bold"]}
        >
            {formats.map(({ value, label, Icon }) =>
                content === "icon" ? (
                    <Tooltip key={value}>
                        <TooltipTrigger
                            render={<ToggleGroupItem value={value} aria-label={label} />}
                        >
                            <Icon />
                        </TooltipTrigger>
                        <TooltipContent>{label}</TooltipContent>
                    </Tooltip>
                ) : (
                    <ToggleGroupItem key={value} value={value}>
                        {label}
                    </ToggleGroupItem>
                ),
            )}
        </ToggleGroup>
    );
}

export default ToggleGroupDemoPreview;
