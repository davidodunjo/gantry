import { Switch as SwitchPrimitive } from "@base-ui/react/switch";
import { cn } from "cn";

type SwitchProps = SwitchPrimitive.Root.Props & {
    size?: "default" | "md";
};

function Switch({ className, size = "default", ...props }: SwitchProps) {
    return (
        <SwitchPrimitive.Root
            data-slot="switch"
            data-size={size}
            className={cn(
                "group/switch peer relative inline-flex shrink-0 cursor-pointer items-center rounded-full bg-foreground/10 p-0.5 ring-[0.5px] ring-border transition-colors duration-quick ease-feedback ring-inset after:absolute after:-inset-x-3 after:-inset-y-2 hover:bg-foreground/15 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring data-[size=default]:h-5 data-[size=default]:w-9 data-[size=md]:h-6 data-[size=md]:w-11 data-checked:bg-primary data-checked:ring-transparent data-checked:hover:bg-primary/90 data-disabled:cursor-not-allowed data-disabled:opacity-50",
                className,
            )}
            {...props}
        >
            <SwitchPrimitive.Thumb
                data-slot="switch-thumb"
                className="pointer-events-none block size-4 rounded-full bg-white shadow-sm transition-[translate,background-color] duration-quick ease-move group-data-[size=md]/switch:size-5 data-checked:translate-x-4 data-checked:bg-primary-foreground group-data-[size=md]/switch:data-checked:translate-x-5 rtl:data-checked:-translate-x-4 rtl:group-data-[size=md]/switch:data-checked:-translate-x-5"
            />
        </SwitchPrimitive.Root>
    );
}

export { Switch };
