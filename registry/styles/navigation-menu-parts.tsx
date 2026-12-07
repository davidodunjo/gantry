import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";
import { navigationMenuLinkHintClassName } from "./navigation-menu";

function NavigationMenuLinkHint({ className, ...props }: ComponentProps<"span">) {
    return (
        <span
            data-slot="navigation-menu-link-hint"
            className={cn(navigationMenuLinkHintClassName, className)}
            {...props}
        />
    );
}

export { NavigationMenuLinkHint };
