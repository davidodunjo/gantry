import { separatorClassName } from "@registry/styles/separator";
import { Separator as SeparatorPrimitive } from "@ui-sdk/react/separator";
import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";

type SeparatorProps = Omit<ComponentProps<typeof SeparatorPrimitive>, "className"> & {
    className?: string;
};

function Separator({ className, orientation = "horizontal", ...props }: SeparatorProps) {
    return (
        <SeparatorPrimitive
            orientation={orientation}
            className={cn(separatorClassName, className)}
            {...props}
        />
    );
}

export { Separator };
