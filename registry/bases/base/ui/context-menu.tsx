import { ContextMenu as MenuPrimitive } from "@base-ui/react/context-menu";
import { Menu } from "@base-ui/react/menu";
import {
    contextMenuContentClassName,
    contextMenuTriggerClassName,
    menuCheckItemClassName,
    menuGroupClassName,
    menuContentClassName,
    menuItemClassName,
    menuItemIndicatorClassName,
    menuLabelClassName,
    menuSeparatorClassName,
    menuShortcutClassName,
    menuSubContentClassName,
    menuSubmenuSideOffset,
    menuSubTriggerClassName,
    menuSubTriggerIconClassName,
} from "@registry/styles/menu";
import { Check, ChevronRight } from "@untitledui/icons";
import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";

// Gantry passes plain class strings, so state functions are left out.
type Styled<Props> = Omit<Props, "className"> & { className?: string };

function ContextMenu(props: MenuPrimitive.Root.Props) {
    return <MenuPrimitive.Root data-slot="context-menu" {...props} />;
}

function ContextMenuPortal(props: MenuPrimitive.Portal.Props) {
    return <MenuPrimitive.Portal data-slot="context-menu-portal" {...props} />;
}

function ContextMenuTrigger({ className, ...props }: Styled<MenuPrimitive.Trigger.Props>) {
    return (
        <MenuPrimitive.Trigger
            data-slot="context-menu-trigger"
            className={cn(contextMenuTriggerClassName, className)}
            {...props}
        />
    );
}

function ContextMenuContent({
    align = "start",
    alignOffset = 4,
    side = "right",
    sideOffset = 0,
    className,
    ...props
}: Styled<MenuPrimitive.Popup.Props> &
    Pick<MenuPrimitive.Positioner.Props, "align" | "alignOffset" | "side" | "sideOffset">) {
    return (
        <MenuPrimitive.Portal>
            <MenuPrimitive.Positioner
                className="isolate z-50 outline-none"
                align={align}
                alignOffset={alignOffset}
                side={side}
                sideOffset={sideOffset}
            >
                <MenuPrimitive.Popup
                    data-slot="context-menu-content"
                    className={cn(menuContentClassName, contextMenuContentClassName, className)}
                    {...props}
                />
            </MenuPrimitive.Positioner>
        </MenuPrimitive.Portal>
    );
}

function ContextMenuGroup({ className, ...props }: Styled<MenuPrimitive.Group.Props>) {
    return (
        <MenuPrimitive.Group
            data-slot="context-menu-group"
            className={cn(menuGroupClassName, className)}
            {...props}
        />
    );
}

function ContextMenuLabel({
    className,
    inset,
    ...props
}: Styled<MenuPrimitive.GroupLabel.Props> & { inset?: boolean }) {
    return (
        <MenuPrimitive.GroupLabel
            data-slot="context-menu-label"
            data-inset={inset}
            className={cn(menuLabelClassName, className)}
            {...props}
        />
    );
}

function ContextMenuItem({
    className,
    inset,
    variant = "default",
    ...props
}: Styled<MenuPrimitive.Item.Props> & { inset?: boolean; variant?: "default" | "destructive" }) {
    return (
        <MenuPrimitive.Item
            data-slot="context-menu-item"
            data-inset={inset}
            data-variant={variant}
            className={cn(menuItemClassName, className)}
            {...props}
        />
    );
}

function ContextMenuSub(props: MenuPrimitive.SubmenuRoot.Props) {
    return <MenuPrimitive.SubmenuRoot data-slot="context-menu-sub" {...props} />;
}

function ContextMenuSubTrigger({
    className,
    inset,
    children,
    ...props
}: Styled<MenuPrimitive.SubmenuTrigger.Props> & { inset?: boolean }) {
    return (
        <MenuPrimitive.SubmenuTrigger
            data-slot="context-menu-sub-trigger"
            data-inset={inset}
            className={cn(menuSubTriggerClassName, className)}
            {...props}
        >
            {children}
            <ChevronRight className={menuSubTriggerIconClassName} />
        </MenuPrimitive.SubmenuTrigger>
    );
}

function ContextMenuSubContent({
    align = "start",
    alignOffset = 0,
    side = "right",
    sideOffset = menuSubmenuSideOffset,
    className,
    ...props
}: ComponentProps<typeof ContextMenuContent>) {
    return (
        <ContextMenuContent
            data-slot="context-menu-sub-content"
            className={cn(menuSubContentClassName, className)}
            align={align}
            alignOffset={alignOffset}
            side={side}
            sideOffset={sideOffset}
            {...props}
        />
    );
}

function ContextMenuCheckboxItem({
    className,
    children,
    inset,
    ...props
}: Styled<MenuPrimitive.CheckboxItem.Props> & { inset?: boolean }) {
    return (
        <MenuPrimitive.CheckboxItem
            data-slot="context-menu-checkbox-item"
            data-inset={inset}
            className={cn(menuCheckItemClassName, className)}
            {...props}
        >
            <span
                data-slot="context-menu-checkbox-item-indicator"
                className={menuItemIndicatorClassName}
            >
                <MenuPrimitive.CheckboxItemIndicator>
                    <Check />
                </MenuPrimitive.CheckboxItemIndicator>
            </span>
            {children}
        </MenuPrimitive.CheckboxItem>
    );
}

function ContextMenuRadioGroup({ className, ...props }: Styled<MenuPrimitive.RadioGroup.Props>) {
    return (
        <MenuPrimitive.RadioGroup
            data-slot="context-menu-radio-group"
            className={cn(menuGroupClassName, className)}
            {...props}
        />
    );
}

function ContextMenuRadioItem({
    className,
    children,
    inset,
    ...props
}: Styled<MenuPrimitive.RadioItem.Props> & { inset?: boolean }) {
    return (
        <MenuPrimitive.RadioItem
            data-slot="context-menu-radio-item"
            data-inset={inset}
            className={cn(menuCheckItemClassName, className)}
            {...props}
        >
            <span
                data-slot="context-menu-radio-item-indicator"
                className={menuItemIndicatorClassName}
            >
                <MenuPrimitive.RadioItemIndicator>
                    <Check />
                </MenuPrimitive.RadioItemIndicator>
            </span>
            {children}
        </MenuPrimitive.RadioItem>
    );
}

function ContextMenuSeparator({ className, ...props }: Styled<Menu.Separator.Props>) {
    return (
        <Menu.Separator
            data-slot="context-menu-separator"
            className={cn(menuSeparatorClassName, className)}
            {...props}
        />
    );
}

function ContextMenuShortcut({ className, ...props }: ComponentProps<"span">) {
    return (
        <span
            data-slot="context-menu-shortcut"
            className={cn(menuShortcutClassName, className)}
            {...props}
        />
    );
}

export {
    ContextMenu,
    ContextMenuCheckboxItem,
    ContextMenuContent,
    ContextMenuGroup,
    ContextMenuItem,
    ContextMenuLabel,
    ContextMenuPortal,
    ContextMenuRadioGroup,
    ContextMenuRadioItem,
    ContextMenuSeparator,
    ContextMenuShortcut,
    ContextMenuSub,
    ContextMenuSubContent,
    ContextMenuSubTrigger,
    ContextMenuTrigger,
};
