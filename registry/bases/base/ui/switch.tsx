import { Switch as SwitchPrimitive } from "@base-ui/react/switch";
import { type SwitchSize, switchClassName, switchThumbClassName } from "@registry/styles/switch";
import { cn } from "@/lib/utils";

type SwitchProps = Omit<SwitchPrimitive.Root.Props, "className"> & {
    className?: string;
    size?: SwitchSize;
};

function Switch({ className, size = "default", ...props }: SwitchProps) {
    return (
        <SwitchPrimitive.Root
            data-slot="switch"
            data-size={size}
            className={cn(switchClassName(size), className)}
            {...props}
        >
            <SwitchPrimitive.Thumb data-slot="switch-thumb" className={switchThumbClassName} />
        </SwitchPrimitive.Root>
    );
}

export { Switch };
