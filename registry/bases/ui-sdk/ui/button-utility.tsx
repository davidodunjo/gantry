import { Button } from "@registry/bases/ui-sdk/ui/button";
import { Tooltip, TooltipContent, TooltipTrigger } from "@registry/bases/ui-sdk/ui/tooltip";
import {
    buttonUtilityButtonVariant,
    buttonUtilityVariants,
    type buttonUtilityColorNames,
} from "@registry/styles/button-utility";
import { IconSlot, type IconProp } from "@registry/styles/icon-slot";
import type { VariantProps } from "class-variance-authority";
import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";

type ButtonUtilityProps = Omit<
    ComponentProps<typeof Button>,
    "variant" | "size" | "children" | "color"
> &
    VariantProps<typeof buttonUtilityVariants> & {
        color?: (typeof buttonUtilityColorNames)[number];
        icon: IconProp;
        tooltip: string;
    };

function ButtonUtility({
    className,
    size = "default",
    color = "secondary",
    icon,
    tooltip,
    disabled,
    ...props
}: ButtonUtilityProps) {
    const button = (
        <Button
            data-slot="button-utility"
            variant={buttonUtilityButtonVariant[color]}
            size="icon"
            aria-label={tooltip}
            disabled={disabled}
            className={cn(buttonUtilityVariants({ size }), className)}
            {...props}
        >
            <IconSlot icon={icon} />
        </Button>
    );
    if (disabled) return button;
    return (
        <Tooltip>
            <TooltipTrigger render={button} />
            <TooltipContent>{tooltip}</TooltipContent>
        </Tooltip>
    );
}

export { ButtonUtility, buttonUtilityVariants };
