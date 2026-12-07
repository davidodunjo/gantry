import { Button as BaseButton } from "@registry/bases/base/ui/button";
import { ButtonGroup as BaseButtonGroup } from "@registry/bases/base/ui/button-group";
import * as BaseTooltip from "@registry/bases/base/ui/tooltip";
import { Button as UiSdkButton } from "@registry/bases/ui-sdk/ui/button";
import { ButtonGroup as UiSdkButtonGroup } from "@registry/bases/ui-sdk/ui/button-group";
import * as UiSdkTooltip from "@registry/bases/ui-sdk/ui/tooltip";
import type {
    buttonGroupOrientationNames,
    buttonGroupVariantNames,
} from "@registry/styles/button-group";
import { AlignCenter, AlignLeft, AlignRight, Lightning01, Plus, Stars02 } from "@untitledui/icons";
import type { ComponentBase } from "@/configs/componentBases";

export const buttonGroupDemoContents = ["text", "icons"] as const;

type ButtonGroupDemoPreviewProps = {
    base: ComponentBase;
    variant: (typeof buttonGroupVariantNames)[number];
    orientation: (typeof buttonGroupOrientationNames)[number];
    content: (typeof buttonGroupDemoContents)[number];
};

const alignments = [
    { label: "Align left", Icon: AlignLeft },
    { label: "Align center", Icon: AlignCenter },
    { label: "Align right", Icon: AlignRight },
];

function ButtonGroupDemoPreview({
    base,
    variant,
    orientation,
    content,
}: ButtonGroupDemoPreviewProps) {
    const isBase = base === "base";
    const Button = isBase ? BaseButton : UiSdkButton;
    const ButtonGroup = isBase ? BaseButtonGroup : UiSdkButtonGroup;
    const { Tooltip, TooltipContent, TooltipTrigger } = isBase ? BaseTooltip : UiSdkTooltip;
    const isPill = variant === "pill";
    const buttonVariant = isPill ? "ghost" : "outline";
    const buttonSize = isPill ? "xs" : "default";

    if (isPill) {
        // Duet idea 1: small related controls share one filled pill.
        return (
            <ButtonGroup variant="pill" orientation={orientation} aria-label="Composer">
                {content === "icons" ? (
                    alignments.map(({ label, Icon }) => (
                        <Tooltip key={label}>
                            <TooltipTrigger
                                render={
                                    <Button
                                        variant={buttonVariant}
                                        size="icon-xs"
                                        aria-label={label}
                                    />
                                }
                            >
                                <Icon className="size-4" />
                            </TooltipTrigger>
                            <TooltipContent>{label}</TooltipContent>
                        </Tooltip>
                    ))
                ) : (
                    <>
                        <Button variant={buttonVariant} size={buttonSize}>
                            <Plus data-icon="inline-start" />
                            Attach
                        </Button>
                        <Button variant={buttonVariant} size={buttonSize}>
                            <Stars02 data-icon="inline-start" />
                            Model
                        </Button>
                        <Button variant={buttonVariant} size={buttonSize}>
                            <Lightning01 data-icon="inline-start" />
                            Auto
                        </Button>
                    </>
                )}
            </ButtonGroup>
        );
    }

    return (
        <ButtonGroup variant="default" orientation={orientation} aria-label="View">
            {content === "icons" ? (
                alignments.map(({ label, Icon }) => (
                    <Tooltip key={label}>
                        <TooltipTrigger
                            render={
                                <Button variant={buttonVariant} size="icon" aria-label={label} />
                            }
                        >
                            <Icon />
                        </TooltipTrigger>
                        <TooltipContent>{label}</TooltipContent>
                    </Tooltip>
                ))
            ) : (
                <>
                    <Button variant={buttonVariant}>Months</Button>
                    <Button variant={buttonVariant}>Years</Button>
                    <Button variant={buttonVariant}>All time</Button>
                </>
            )}
        </ButtonGroup>
    );
}

export default ButtonGroupDemoPreview;
