import { type SwitchSize, switchClassName, switchThumbClassName } from "@registry/styles/switch";
import { Switch as SwitchPrimitive, SwitchThumb } from "@ui-sdk/react/switch";
import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";

type SwitchProps = Omit<ComponentProps<typeof SwitchPrimitive>, "className"> & {
    className?: string;
    size?: SwitchSize;
};

function Switch({ className, size = "default", ...props }: SwitchProps) {
    return (
        <SwitchPrimitive
            data-size={size}
            className={cn(switchClassName(size), className)}
            {...props}
        >
            <SwitchThumb className={switchThumbClassName} />
        </SwitchPrimitive>
    );
}

export { Switch };
