import { NavigationMenu as NavigationMenuPrimitive } from "@base-ui/react/navigation-menu";
import { ChevronDown } from "@untitledui/icons";
import { cva } from "class-variance-authority";
import { cn } from "cn";
import type { ComponentPropsWithRef } from "react";

function NavigationMenu({
    align = "start",
    className,
    children,
    ...props
}: NavigationMenuPrimitive.Root.Props & Pick<NavigationMenuPrimitive.Positioner.Props, "align">) {
    return (
        <NavigationMenuPrimitive.Root
            data-slot="navigation-menu"
            className={cn(
                "group/navigation-menu relative flex max-w-max flex-1 items-center justify-center",
                className,
            )}
            {...props}
        >
            {children}
            <NavigationMenuPositioner align={align} />
        </NavigationMenuPrimitive.Root>
    );
}

function NavigationMenuList({
    className,
    ...props
}: ComponentPropsWithRef<typeof NavigationMenuPrimitive.List>) {
    return (
        <NavigationMenuPrimitive.List
            data-slot="navigation-menu-list"
            className={cn(
                "group flex flex-1 list-none flex-wrap items-center justify-center gap-0.5",
                className,
            )}
            {...props}
        />
    );
}

function NavigationMenuItem({
    className,
    ...props
}: ComponentPropsWithRef<typeof NavigationMenuPrimitive.Item>) {
    return (
        <NavigationMenuPrimitive.Item
            data-slot="navigation-menu-item"
            className={cn("relative", className)}
            {...props}
        />
    );
}

const navigationMenuTriggerStyle = cva(
    "group/navigation-menu-trigger inline-flex h-9 w-max cursor-pointer items-center justify-center gap-1 rounded-md px-3 text-sm font-medium text-foreground/80 transition-colors duration-100 ease-linear hover:bg-accent hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring disabled:pointer-events-none disabled:opacity-50 data-popup-open:bg-accent data-popup-open:text-foreground",
);

function NavigationMenuTrigger({
    className,
    children,
    ...props
}: NavigationMenuPrimitive.Trigger.Props) {
    return (
        <NavigationMenuPrimitive.Trigger
            data-slot="navigation-menu-trigger"
            className={cn(navigationMenuTriggerStyle(), className)}
            {...props}
        >
            {children}
            <ChevronDown
                aria-hidden="true"
                className="size-4 stroke-[2.25px] text-foreground/40 transition-transform duration-200 ease-out group-data-popup-open/navigation-menu-trigger:rotate-180"
            />
        </NavigationMenuPrimitive.Trigger>
    );
}

function NavigationMenuContent({ className, ...props }: NavigationMenuPrimitive.Content.Props) {
    return (
        <NavigationMenuPrimitive.Content
            data-slot="navigation-menu-content"
            className={cn(
                "h-full w-[min(calc(100vw-2rem),26rem)] p-1.5 transition-[opacity,transform,translate] duration-350 ease-[cubic-bezier(0.22,1,0.36,1)] data-ending-style:opacity-0 data-starting-style:opacity-0 data-ending-style:data-[activation-direction=left]:translate-x-1/2 data-starting-style:data-[activation-direction=left]:-translate-x-1/2 data-ending-style:data-[activation-direction=right]:-translate-x-1/2 data-starting-style:data-[activation-direction=right]:translate-x-1/2",
                className,
            )}
            {...props}
        />
    );
}

function NavigationMenuPositioner({
    className,
    side = "bottom",
    sideOffset = 8,
    align = "start",
    alignOffset = 0,
    ...props
}: NavigationMenuPrimitive.Positioner.Props) {
    return (
        <NavigationMenuPrimitive.Portal>
            <NavigationMenuPrimitive.Positioner
                data-slot="navigation-menu-positioner"
                side={side}
                sideOffset={sideOffset}
                align={align}
                alignOffset={alignOffset}
                className={cn(
                    "isolate z-50 h-(--positioner-height) w-(--positioner-width) max-w-(--available-width) transition-[top,left,right,bottom] duration-350 ease-[cubic-bezier(0.22,1,0.36,1)] before:absolute before:inset-x-0 before:h-2.5 before:content-[''] data-instant:transition-none data-[side=bottom]:before:-top-2.5",
                    className,
                )}
                {...props}
            >
                <NavigationMenuPrimitive.Popup
                    data-slot="navigation-menu-popup"
                    className="relative h-(--popup-height) w-(--popup-width) origin-(--transform-origin) rounded-xl bg-popover text-popover-foreground shadow-lg ring-1 ring-border transition-[opacity,transform,width,height,scale,translate] duration-350 ease-[cubic-bezier(0.22,1,0.36,1)] outline-none data-ending-style:scale-95 data-ending-style:opacity-0 data-ending-style:duration-150 data-starting-style:scale-95 data-starting-style:opacity-0"
                >
                    <NavigationMenuPrimitive.Viewport className="relative size-full overflow-hidden rounded-[inherit]" />
                </NavigationMenuPrimitive.Popup>
            </NavigationMenuPrimitive.Positioner>
        </NavigationMenuPrimitive.Portal>
    );
}

function NavigationMenuLink({ className, ...props }: NavigationMenuPrimitive.Link.Props) {
    return (
        <NavigationMenuPrimitive.Link
            data-slot="navigation-menu-link"
            className={cn(
                "flex items-center gap-2 rounded-md p-2 text-sm font-medium text-foreground/80 transition-colors duration-100 ease-linear hover:bg-accent hover:text-foreground focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-ring data-active:bg-accent data-active:text-foreground [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4 [&_svg:not([class*='text-'])]:text-foreground/40",
                className,
            )}
            {...props}
        />
    );
}

function NavigationMenuIndicator({
    className,
    ...props
}: ComponentPropsWithRef<typeof NavigationMenuPrimitive.Icon>) {
    return (
        <NavigationMenuPrimitive.Icon
            data-slot="navigation-menu-indicator"
            className={cn(
                "top-full z-1 flex h-1.5 items-end justify-center overflow-hidden",
                className,
            )}
            {...props}
        >
            <div className="relative top-[60%] h-2 w-2 rotate-45 rounded-tl-sm bg-border shadow-md" />
        </NavigationMenuPrimitive.Icon>
    );
}

export {
    NavigationMenu,
    NavigationMenuContent,
    NavigationMenuIndicator,
    NavigationMenuItem,
    NavigationMenuLink,
    NavigationMenuList,
    NavigationMenuTrigger,
    navigationMenuTriggerStyle,
    NavigationMenuPositioner,
};
