import * as BaseInputGroup from "@registry/bases/base/ui/input-group";
import * as BaseTooltip from "@registry/bases/base/ui/tooltip";
import * as UiSdkInputGroup from "@registry/bases/ui-sdk/ui/input-group";
import * as UiSdkTooltip from "@registry/bases/ui-sdk/ui/tooltip";
import type { InputSize } from "@registry/styles/input";
import { Copy01, SearchLg } from "@untitledui/icons";
import type { ComponentBase } from "@/configs/componentBases";
import type { fieldDemoStates } from "@/configs/demoOptions";

export const inputGroupDemoAddons = ["icon", "text", "attached", "button"] as const;

type InputGroupDemoPreviewProps = {
    base: ComponentBase;
    size: InputSize;
    state: (typeof fieldDemoStates)[number];
    addon: (typeof inputGroupDemoAddons)[number];
};

function InputGroupDemoPreview({ base, size, state, addon }: InputGroupDemoPreviewProps) {
    const { InputGroup, InputGroupAddon, InputGroupButton, InputGroupInput, InputGroupText } =
        base === "base" ? BaseInputGroup : UiSdkInputGroup;
    const { Tooltip, TooltipContent, TooltipTrigger } =
        base === "base" ? BaseTooltip : UiSdkTooltip;
    const disabled = state === "disabled";
    const controlProps = { disabled, "aria-invalid": state === "invalid" || undefined };

    return (
        <InputGroup size={size} className="w-80 max-w-full">
            {addon === "icon" && (
                <>
                    <InputGroupAddon>
                        <SearchLg />
                    </InputGroupAddon>
                    <InputGroupInput aria-label="Search" placeholder="Search" {...controlProps} />
                </>
            )}
            {addon === "text" && (
                <>
                    <InputGroupAddon>
                        <InputGroupText>$</InputGroupText>
                    </InputGroupAddon>
                    <InputGroupInput aria-label="Amount" placeholder="0.00" {...controlProps} />
                    <InputGroupAddon align="inline-end">
                        <InputGroupText>USD</InputGroupText>
                    </InputGroupAddon>
                </>
            )}
            {addon === "attached" && (
                <>
                    <InputGroupAddon attached>
                        <InputGroupText>https://</InputGroupText>
                    </InputGroupAddon>
                    <InputGroupInput
                        aria-label="Website"
                        placeholder="gneiss.dev"
                        {...controlProps}
                    />
                </>
            )}
            {addon === "button" && (
                <>
                    <InputGroupInput
                        aria-label="Invite link"
                        defaultValue="gneiss.dev/invite/olivia"
                        {...controlProps}
                    />
                    <InputGroupAddon align="inline-end">
                        <Tooltip>
                            <TooltipTrigger
                                render={
                                    <InputGroupButton
                                        size="icon-xs"
                                        aria-label="Copy link"
                                        disabled={disabled}
                                    />
                                }
                            >
                                <Copy01 />
                            </TooltipTrigger>
                            <TooltipContent>Copy link</TooltipContent>
                        </Tooltip>
                    </InputGroupAddon>
                </>
            )}
        </InputGroup>
    );
}

export default InputGroupDemoPreview;
