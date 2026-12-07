import { Menu as MenuPrimitive } from "@base-ui/react/menu";
import {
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

function DropdownMenu(props: MenuPrimitive.Root.Props) {
    return <MenuPrimitive.Root data-slot="dropdown-menu" {...props} />;
}

function DropdownMenuPortal(props: MenuPrimitive.Portal.Props) {
    return <MenuPrimitive.Portal data-slot="dropdown-menu-portal" {...props} />;
}

function DropdownMenuTrigger(props: MenuPrimitive.Trigger.Props) {
    return <MenuPrimitive.Trigger data-slot="dropdown-menu-trigger" {...props} />;
}

function DropdownMenuContent({
    align = "start",
    alignOffset = 0,
    side = "bottom",
    sideOffset = 4,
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
                    data-slot="dropdown-menu-content"
                    className={cn(menuContentClassName, className)}
                    {...props}
                />
            </MenuPrimitive.Positioner>
        </MenuPrimitive.Portal>
    );
}

function DropdownMenuGroup({ className, ...props }: Styled<MenuPrimitive.Group.Props>) {
    return (
        <MenuPrimitive.Group
            data-slot="dropdown-menu-group"
            className={cn(menuGroupClassName, className)}
            {...props}
        />
    );
}

function DropdownMenuLabel({
    className,
    inset,
    ...props
}: Styled<MenuPrimitive.GroupLabel.Props> & { inset?: boolean }) {
    return (
        <MenuPrimitive.GroupLabel
            data-slot="dropdown-menu-label"
            data-inset={inset}
            className={cn(menuLabelClassName, className)}
            {...props}
        />
    );
}

function DropdownMenuItem({
    className,
    inset,
    variant = "default",
    ...props
}: Styled<MenuPrimitive.Item.Props> & { inset?: boolean; variant?: "default" | "destructive" }) {
    return (
        <MenuPrimitive.Item
            data-slot="dropdown-menu-item"
            data-inset={inset}
            data-variant={variant}
            className={cn(menuItemClassName, className)}
            {...props}
        />
    );
}

function DropdownMenuSub(props: MenuPrimitive.SubmenuRoot.Props) {
    return <MenuPrimitive.SubmenuRoot data-slot="dropdown-menu-sub" {...props} />;
}

function DropdownMenuSubTrigger({
    className,
    inset,
    children,
    ...props
}: Styled<MenuPrimitive.SubmenuTrigger.Props> & { inset?: boolean }) {
    return (
        <MenuPrimitive.SubmenuTrigger
            data-slot="dropdown-menu-sub-trigger"
            data-inset={inset}
            className={cn(menuSubTriggerClassName, className)}
            {...props}
        >
            {children}
            <ChevronRight className={menuSubTriggerIconClassName} />
        </MenuPrimitive.SubmenuTrigger>
    );
}

function DropdownMenuSubContent({
    align = "start",
    alignOffset = 0,
    side = "right",
    sideOffset = menuSubmenuSideOffset,
    className,
    ...props
}: ComponentProps<typeof DropdownMenuContent>) {
    return (
        <DropdownMenuContent
            data-slot="dropdown-menu-sub-content"
            className={cn(menuSubContentClassName, className)}
            align={align}
            alignOffset={alignOffset}
            side={side}
            sideOffset={sideOffset}
            {...props}
        />
    );
}

function DropdownMenuCheckboxItem({
    className,
    children,
    inset,
    ...props
}: Styled<MenuPrimitive.CheckboxItem.Props> & { inset?: boolean }) {
    return (
        <MenuPrimitive.CheckboxItem
            data-slot="dropdown-menu-checkbox-item"
            data-inset={inset}
            className={cn(menuCheckItemClassName, className)}
            {...props}
        >
            <span
                data-slot="dropdown-menu-checkbox-item-indicator"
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

function DropdownMenuRadioGroup({ className, ...props }: Styled<MenuPrimitive.RadioGroup.Props>) {
    return (
        <MenuPrimitive.RadioGroup
            data-slot="dropdown-menu-radio-group"
            className={cn(menuGroupClassName, className)}
            {...props}
        />
    );
}

function DropdownMenuRadioItem({
    className,
    children,
    inset,
    ...props
}: Styled<MenuPrimitive.RadioItem.Props> & { inset?: boolean }) {
    return (
        <MenuPrimitive.RadioItem
            data-slot="dropdown-menu-radio-item"
            data-inset={inset}
            className={cn(menuCheckItemClassName, className)}
            {...props}
        >
            <span
                data-slot="dropdown-menu-radio-item-indicator"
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

function DropdownMenuSeparator({ className, ...props }: Styled<MenuPrimitive.Separator.Props>) {
    return (
        <MenuPrimitive.Separator
            data-slot="dropdown-menu-separator"
            className={cn(menuSeparatorClassName, className)}
            {...props}
        />
    );
}

function DropdownMenuShortcut({ className, ...props }: ComponentProps<"span">) {
    return (
        <span
            data-slot="dropdown-menu-shortcut"
            className={cn(menuShortcutClassName, className)}
            {...props}
        />
    );
}

export {
    DropdownMenu,
    DropdownMenuCheckboxItem,
    DropdownMenuContent,
    DropdownMenuGroup,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuPortal,
    DropdownMenuRadioGroup,
    DropdownMenuRadioItem,
    DropdownMenuSeparator,
    DropdownMenuShortcut,
    DropdownMenuSub,
    DropdownMenuSubContent,
    DropdownMenuSubTrigger,
    DropdownMenuTrigger,
};
