import type { VariantProps } from "class-variance-authority";
import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";
import { kbdGroupClassName, kbdVariants } from "./kbd";

type KbdProps = ComponentProps<"kbd"> & VariantProps<typeof kbdVariants>;

function Kbd({ className, variant = "default", ...props }: KbdProps) {
    return (
        <kbd
            data-slot="kbd"
            data-variant={variant}
            className={cn(kbdVariants({ variant }), className)}
            {...props}
        />
    );
}

function KbdGroup({ className, ...props }: ComponentProps<"span">) {
    return <span data-slot="kbd-group" className={cn(kbdGroupClassName, className)} {...props} />;
}

export { Kbd, KbdGroup, kbdVariants };
