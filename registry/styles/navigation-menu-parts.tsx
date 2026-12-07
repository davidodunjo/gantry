import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";
import { navigationMenuLinkHintClassName } from "./navigation-menu";

// The muted line under a panel link's title. It has no behaviour, so both bases share it.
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
