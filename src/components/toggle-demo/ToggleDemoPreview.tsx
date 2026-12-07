import { Toggle as BaseToggle } from "@registry/bases/base/ui/toggle";
import {
    ToggleGroup as BaseToggleGroup,
    ToggleGroupItem as BaseToggleGroupItem,
} from "@registry/bases/base/ui/toggle-group";
import * as BaseTooltip from "@registry/bases/base/ui/tooltip";
import { Toggle as UiSdkToggle } from "@registry/bases/ui-sdk/ui/toggle";
import {
    ToggleGroup as UiSdkToggleGroup,
    ToggleGroupItem as UiSdkToggleGroupItem,
} from "@registry/bases/ui-sdk/ui/toggle-group";
import * as UiSdkTooltip from "@registry/bases/ui-sdk/ui/tooltip";
import type { ToggleSize, ToggleVariant } from "@registry/styles/toggle";
import { Bold01, Italic01, Star01, Underline01 } from "@untitledui/icons";
import type { ComponentBase } from "@/configs/componentBases";

export const toggleDemoContents = ["icon", "label"] as const;
export const toggleDemoKinds = ["toggle", "group"] as const;
export const toggleDemoSelections = ["multiple", "single"] as const;
export const toggleDemoSpacings = ["apart", "joined"] as const;

type ToggleDemoPreviewProps = {
    base: ComponentBase;
    kind: (typeof toggleDemoKinds)[number];
    variant: ToggleVariant;
    size: ToggleSize;
    content: (typeof toggleDemoContents)[number];
    selection: (typeof toggleDemoSelections)[number];
    spacing: (typeof toggleDemoSpacings)[number];
    disabled: boolean;
};

const formats = [
    { value: "bold", label: "Bold", Icon: Bold01 },
    { value: "italic", label: "Italic", Icon: Italic01 },
    { value: "underline", label: "Underline", Icon: Underline01 },
] as const;

function ToggleDemoPreview({
    base,
    kind,
    variant,
    size,
    content,
    selection,
    spacing,
    disabled,
}: ToggleDemoPreviewProps) {
    const isBase = base === "base";
    const Toggle = isBase ? BaseToggle : UiSdkToggle;
    const ToggleGroup = isBase ? BaseToggleGroup : UiSdkToggleGroup;
    const ToggleGroupItem = isBase ? BaseToggleGroupItem : UiSdkToggleGroupItem;
    const { Tooltip, TooltipContent, TooltipTrigger } = isBase ? BaseTooltip : UiSdkTooltip;

    if (kind === "toggle") {
        return content === "icon" ? (
            <Tooltip>
                <TooltipTrigger
                    render={
                        <Toggle
                            variant={variant}
                            size={size}
                            disabled={disabled}
                            aria-label="Star"
                        />
                    }
                >
                    <Star01 />
                </TooltipTrigger>
                <TooltipContent>Star</TooltipContent>
            </Tooltip>
        ) : (
            <Toggle variant={variant} size={size} disabled={disabled}>
                <Star01 data-icon="inline-start" />
                Star
            </Toggle>
        );
    }

    return (
        <ToggleGroup
            key={`${selection}-${spacing}`}
            multiple={selection === "multiple"}
            variant={variant}
            size={size}
            spacing={spacing === "joined" ? 0 : 1}
            disabled={disabled}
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

export default ToggleDemoPreview;
