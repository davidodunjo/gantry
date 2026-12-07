import { NavigationMenu as NavigationMenuPrimitive } from "@base-ui/react/navigation-menu";
import {
    navigationMenuBaseMotionClassName,
    navigationMenuBasePopupClassName,
    navigationMenuBasePositionerClassName,
    navigationMenuBaseViewportClassName,
    navigationMenuBarLinkClassName,
    navigationMenuClassName,
    navigationMenuContentClassName,
    navigationMenuItemClassName,
    navigationMenuLinkClassName,
    navigationMenuListClassName,
    navigationMenuTriggerClassName,
    navigationMenuTriggerIconClassName,
} from "@registry/styles/navigation-menu";
import { ChevronDown } from "@untitledui/icons";
import { cn } from "@/lib/utils";

export { NavigationMenuLinkHint } from "@registry/styles/navigation-menu-parts";

// Gantry passes plain class strings, so state functions are left out.
type Styled<Props> = Omit<Props, "className"> & { className?: string };

function NavigationMenu({
    align = "start",
    sideOffset = 8,
    className,
    children,
    ...props
}: Styled<NavigationMenuPrimitive.Root.Props> &
    Pick<NavigationMenuPrimitive.Positioner.Props, "align" | "sideOffset">) {
    return (
        <NavigationMenuPrimitive.Root
            data-slot="navigation-menu"
            className={cn(navigationMenuClassName, className)}
            {...props}
        >
            {children}
            <NavigationMenuPrimitive.Portal>
                <NavigationMenuPrimitive.Positioner
                    align={align}
                    sideOffset={sideOffset}
                    className={navigationMenuBasePositionerClassName}
                >
                    <NavigationMenuPrimitive.Popup className={navigationMenuBasePopupClassName}>
                        <NavigationMenuPrimitive.Viewport
                            className={navigationMenuBaseViewportClassName}
                        />
                    </NavigationMenuPrimitive.Popup>
                </NavigationMenuPrimitive.Positioner>
            </NavigationMenuPrimitive.Portal>
        </NavigationMenuPrimitive.Root>
    );
}

function NavigationMenuList({ className, ...props }: Styled<NavigationMenuPrimitive.List.Props>) {
    return (
        <NavigationMenuPrimitive.List
            data-slot="navigation-menu-list"
            className={cn(navigationMenuListClassName, className)}
            {...props}
        />
    );
}

function NavigationMenuItem({ className, ...props }: Styled<NavigationMenuPrimitive.Item.Props>) {
    return (
        <NavigationMenuPrimitive.Item
            data-slot="navigation-menu-item"
            className={cn(navigationMenuItemClassName, className)}
            {...props}
        />
    );
}

function NavigationMenuTrigger({
    className,
    children,
    ...props
}: Styled<NavigationMenuPrimitive.Trigger.Props>) {
    return (
        <NavigationMenuPrimitive.Trigger
            data-slot="navigation-menu-trigger"
            className={cn(navigationMenuTriggerClassName, className)}
            {...props}
        >
            {children}
            <ChevronDown aria-hidden="true" className={navigationMenuTriggerIconClassName} />
        </NavigationMenuPrimitive.Trigger>
    );
}

function NavigationMenuContent({
    className,
    ...props
}: Styled<NavigationMenuPrimitive.Content.Props>) {
    return (
        <NavigationMenuPrimitive.Content
            data-slot="navigation-menu-content"
            className={cn(
                navigationMenuContentClassName,
                navigationMenuBaseMotionClassName,
                className,
            )}
            {...props}
        />
    );
}

type NavigationMenuLinkProps = Styled<NavigationMenuPrimitive.Link.Props> & {
    // Marks the link for the page you are on.
    current?: boolean;
    // A top-level link in the bar, not a row in a panel.
    bar?: boolean;
};

function NavigationMenuLink({
    className,
    current,
    bar = false,
    ...props
}: NavigationMenuLinkProps) {
    return (
        <NavigationMenuPrimitive.Link
            data-slot="navigation-menu-link"
            active={current}
            aria-current={current ? "page" : undefined}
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
