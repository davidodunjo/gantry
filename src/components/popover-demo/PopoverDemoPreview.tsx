import { Button as BaseButton } from "@registry/bases/base/ui/button";
import * as BasePopover from "@registry/bases/base/ui/popover";
import { Button as UiSdkButton } from "@registry/bases/ui-sdk/ui/button";
import * as UiSdkPopover from "@registry/bases/ui-sdk/ui/popover";
import type { ComponentBase } from "@/configs/componentBases";
import type { PopoverDemo } from "@/hooks/usePopoverDemo";

type PopoverDemoPreviewProps = { demo: PopoverDemo; base: ComponentBase };

function PopoverDemoPreview({ demo, base }: PopoverDemoPreviewProps) {
    const {
        Popover,
        PopoverContent,
        PopoverDescription,
        PopoverHeader,
        PopoverTitle,
        PopoverTrigger,
    } = base === "base" ? BasePopover : UiSdkPopover;
    const Button = base === "base" ? BaseButton : UiSdkButton;

    return (
        <Popover>
            <PopoverTrigger render={<Button variant="outline" />}>Share</PopoverTrigger>
            <PopoverContent side={demo.side} align={demo.align}>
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
