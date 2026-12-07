import {
    navigationMenuBarLinkClassName,
    navigationMenuClassName,
    navigationMenuContentClassName,
    navigationMenuItemClassName,
    navigationMenuLinkClassName,
    navigationMenuListClassName,
    navigationMenuTriggerClassName,
    navigationMenuTriggerIconClassName,
    navigationMenuUiSdkMotionClassName,
    navigationMenuUiSdkViewportClassName,
} from "@registry/styles/navigation-menu";
import {
    NavigationMenu as NavigationMenuPrimitive,
    NavigationMenuContent as NavigationMenuContentPrimitive,
    NavigationMenuItem as NavigationMenuItemPrimitive,
    NavigationMenuLink as NavigationMenuLinkPrimitive,
    NavigationMenuList as NavigationMenuListPrimitive,
    NavigationMenuTrigger as NavigationMenuTriggerPrimitive,
    NavigationMenuViewport,
} from "@ui-sdk/react/navigation-menu";
import { ChevronDown } from "@untitledui/icons";
import type { ComponentProps, ReactNode } from "react";
import { cn } from "@/lib/utils";

export { NavigationMenuLinkHint } from "@registry/styles/navigation-menu-parts";

// Gantry passes plain class strings, so state functions are left out.
type Styled<Props> = Omit<Props, "className" | "children"> & {
    className?: string;
    children?: ReactNode;
};

function NavigationMenu({
    className,
    children,
    sideOffset = 8,
    ...props
}: Styled<ComponentProps<typeof NavigationMenuPrimitive>> & { sideOffset?: number }) {
    return (
        <NavigationMenuPrimitive className={cn(navigationMenuClassName, className)} {...props}>
            {children}
            <NavigationMenuViewport
                sideOffset={sideOffset}
                className={navigationMenuUiSdkViewportClassName}
            />
        </NavigationMenuPrimitive>
    );
}

function NavigationMenuList({
    className,
    ...props
}: Styled<ComponentProps<typeof NavigationMenuListPrimitive>>) {
    return (
        <NavigationMenuListPrimitive
            className={cn(navigationMenuListClassName, className)}
            {...props}
        />
    );
}

function NavigationMenuItem({
    className,
    ...props
}: Styled<ComponentProps<typeof NavigationMenuItemPrimitive>>) {
    return (
        <NavigationMenuItemPrimitive
            className={cn(navigationMenuItemClassName, className)}
            {...props}
        />
    );
}

function NavigationMenuTrigger({
    className,
    children,
    ...props
}: Styled<ComponentProps<typeof NavigationMenuTriggerPrimitive>>) {
    return (
        <NavigationMenuTriggerPrimitive
            className={cn(navigationMenuTriggerClassName, className)}
            {...props}
        >
            {children}
            <ChevronDown aria-hidden="true" className={navigationMenuTriggerIconClassName} />
        </NavigationMenuTriggerPrimitive>
    );
}

function NavigationMenuContent({
    className,
    ...props
}: Styled<ComponentProps<typeof NavigationMenuContentPrimitive>>) {
    return (
        <NavigationMenuContentPrimitive
            className={cn(
                navigationMenuContentClassName,
                navigationMenuUiSdkMotionClassName,
                className,
            )}
            {...props}
        />
    );
}

function NavigationMenuLink({
    className,
    bar = false,
    ...props
}: Styled<ComponentProps<typeof NavigationMenuLinkPrimitive>> & {
    // A top-level link in the bar, not a row in a panel.
    bar?: boolean;
}) {
    return (
        <NavigationMenuLinkPrimitive
            className={cn(
                bar ? navigationMenuBarLinkClassName : navigationMenuLinkClassName,
                className,
            )}
            {...props}
        />
    );
}

export {
    NavigationMenu,
    NavigationMenuContent,
    NavigationMenuItem,
    NavigationMenuLink,
    NavigationMenuList,
    NavigationMenuTrigger,
};
