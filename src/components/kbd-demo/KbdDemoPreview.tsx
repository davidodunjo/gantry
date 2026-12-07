import { Button as BaseButton } from "@registry/bases/base/ui/button";
import { Kbd as BaseKbd, KbdGroup as BaseKbdGroup } from "@registry/bases/base/ui/kbd";
import * as BaseTooltip from "@registry/bases/base/ui/tooltip";
import { Button as UiSdkButton } from "@registry/bases/ui-sdk/ui/button";
import { Kbd as UiSdkKbd, KbdGroup as UiSdkKbdGroup } from "@registry/bases/ui-sdk/ui/kbd";
import * as UiSdkTooltip from "@registry/bases/ui-sdk/ui/tooltip";
import type { kbdVariantNames } from "@registry/styles/kbd";
import { Save01 } from "@untitledui/icons";
import type { ComponentBase } from "@/configs/componentBases";
import { cn } from "@/lib/utils";

export const kbdDemoContents = ["key", "group", "in tooltip"] as const;

type KbdDemoPreviewProps = {
    base: ComponentBase;
    variant: (typeof kbdVariantNames)[number];
    content: (typeof kbdDemoContents)[number];
};

function KbdDemoPreview({ base, variant, content }: KbdDemoPreviewProps) {
    const isBase = base === "base";
    const Kbd = isBase ? BaseKbd : UiSdkKbd;
    const KbdGroup = isBase ? BaseKbdGroup : UiSdkKbdGroup;
    const Button = isBase ? BaseButton : UiSdkButton;
    const { Tooltip, TooltipContent, TooltipTrigger } = isBase ? BaseTooltip : UiSdkTooltip;

    if (content === "in tooltip") {
        return (
            <Tooltip>
                <TooltipTrigger
                    render={
                        <Button variant="outline" size="icon" aria-label="Save">
                            <Save01 />
                        </Button>
                    }
                />
                <TooltipContent className="flex-row items-center gap-2">
                    Save
                    <KbdGroup>
                        <Kbd variant="inverse">⌘</Kbd>
                        <Kbd variant="inverse">S</Kbd>
                    </KbdGroup>
                </TooltipContent>
            </Tooltip>
        );
    }

    return (
        <div
            className={cn(
                "flex items-center justify-center rounded-xl p-4",
                variant === "inverse" && "bg-tooltip",
            )}
        >
            {content === "key" ? (
                <Kbd variant={variant}>Esc</Kbd>
            ) : (
                <KbdGroup>
                    <Kbd variant={variant}>⌘</Kbd>
                    <Kbd variant={variant}>K</Kbd>
                </KbdGroup>
            )}
        </div>
    );
}

export default KbdDemoPreview;
