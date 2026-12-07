import * as BaseButton from "@registry/bases/base/ui/button";
import * as BasePopover from "@registry/bases/base/ui/popover";
import * as UiSdkButton from "@registry/bases/ui-sdk/ui/button";
import * as UiSdkPopover from "@registry/bases/ui-sdk/ui/popover";
import type { ComponentBase } from "@/configs/componentBases";
import type { demoSides } from "@/configs/demoOptions";

export const popoverDemoAligns = ["start", "center", "end"] as const;

type PopoverDemoPreviewProps = {
    base: ComponentBase;
    side: (typeof demoSides)[number];
    align: (typeof popoverDemoAligns)[number];
};

function PopoverDemoPreview({ base, side, align }: PopoverDemoPreviewProps) {
    const {
        Popover,
        PopoverContent,
        PopoverDescription,
        PopoverHeader,
        PopoverTitle,
        PopoverTrigger,
    } = base === "base" ? BasePopover : UiSdkPopover;
    const { Button } = base === "base" ? BaseButton : UiSdkButton;

    return (
        <Popover>
            <PopoverTrigger render={<Button variant="outline" />}>Share</PopoverTrigger>
            <PopoverContent side={side} align={align}>
                <PopoverHeader>
                    <PopoverTitle>Share this file</PopoverTitle>
                    <PopoverDescription>
                        Anyone in your workspace with the link can view it.
                    </PopoverDescription>
                </PopoverHeader>
                <Button variant="outline" size="xs" className="self-start">
                    Copy link
                </Button>
            </PopoverContent>
        </Popover>
    );
}

export default PopoverDemoPreview;
