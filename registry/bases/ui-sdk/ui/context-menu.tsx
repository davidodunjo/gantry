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
import {
    MenuCheckboxItem,
    MenuContent,
    MenuGroup,
    MenuGroupLabel,
    MenuItem,
    MenuItemIndicator,
    Menu as MenuPrimitive,
    MenuRadioGroup,
    MenuRadioItem,
    MenuSeparator,
    MenuSub,
    MenuSubContent,
    MenuSubTrigger,
    MenuContextTrigger,
} from "@ui-sdk/react/menu";
import { Check, ChevronRight } from "@untitledui/icons";
import { type ComponentProps, type ReactNode, useId } from "react";
import { cn } from "@/lib/utils";

// Gantry passes plain class strings, so state functions are left out.
type Styled<Props> = Omit<Props, "className"> & { className?: string };

function ContextMenu(props: ComponentProps<typeof MenuPrimitive>) {
    return <MenuPrimitive {...props} />;
}

// UI SDK puts the menu above the page itself, so the portal only passes its children through.
function ContextMenuPortal({ children }: { children?: ReactNode }) {
    return children;
}

function ContextMenuTrigger({
    className,
    ...props
}: Styled<ComponentProps<typeof MenuContextTrigger>>) {
    return <MenuContextTrigger className={cn(contextMenuTriggerClassName, className)} {...props} />;
}

function ContextMenuContent({
    align = "start",
    side = "right",
    sideOffset = 0,
    className,
    ...props
}: Styled<ComponentProps<typeof MenuContent>>) {
    return (
        <MenuContent
            align={align}
            side={side}
            sideOffset={sideOffset}
            className={cn(menuContentClassName, contextMenuContentClassName, className)}
            {...props}
        />
    );
}

function ContextMenuGroup({ className, ...props }: Styled<ComponentProps<typeof MenuGroup>>) {
    return <MenuGroup className={cn(menuGroupClassName, className)} {...props} />;
}

function ContextMenuLabel({
    className,
    inset,
    ...props
}: Styled<ComponentProps<typeof MenuGroupLabel>> & { inset?: boolean }) {
    return (
        <MenuGroupLabel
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
}: Styled<ComponentProps<typeof MenuItem>> & {
    inset?: boolean;
    variant?: "default" | "destructive";
}) {
    return (
        <MenuItem
            data-inset={inset}
            data-variant={variant}
            className={cn(menuItemClassName, className)}
            {...props}
        />
    );
}

function ContextMenuSub(props: ComponentProps<typeof MenuSub>) {
    return <MenuSub {...props} />;
}

function ContextMenuSubTrigger({
    className,
    inset,
    children,
    ...props
}: Styled<ComponentProps<typeof MenuSubTrigger>> & { inset?: boolean; children?: ReactNode }) {
    return (
        <MenuSubTrigger
            data-inset={inset}
            className={cn(menuSubTriggerClassName, className)}
            {...props}
        >
            {children}
            <ChevronRight className={menuSubTriggerIconClassName} />
        </MenuSubTrigger>
    );
}

function ContextMenuSubContent({
    align = "start",
    side = "right",
    sideOffset = menuSubmenuSideOffset,
    className,
    ...props
}: Styled<ComponentProps<typeof MenuSubContent>>) {
    return (
        <MenuSubContent
            align={align}
            side={side}
            sideOffset={sideOffset}
            className={cn(menuContentClassName, menuSubContentClassName, className)}
            {...props}
        />
    );
}

function ContextMenuCheckboxItem({
    className,
    children,
    inset,
    value,
    ...props
}: Omit<Styled<ComponentProps<typeof MenuCheckboxItem>>, "value"> & {
    inset?: boolean;
    children?: ReactNode;
    // UI SDK names each checkbox item; shadcn code leaves it out, so one is generated.
    value?: string;
}) {
    const generatedValue = useId();

    return (
        <MenuCheckboxItem
            value={value ?? generatedValue}
            data-inset={inset}
            className={cn(menuCheckItemClassName, className)}
            {...props}
        >
            <MenuItemIndicator keepMounted className={menuItemIndicatorClassName}>
                {(state) => state.checked && <Check />}
            </MenuItemIndicator>
            {children}
        </MenuCheckboxItem>
    );
}

function ContextMenuRadioGroup({
    className,
    ...props
}: Styled<ComponentProps<typeof MenuRadioGroup>>) {
    return <MenuRadioGroup className={cn(menuGroupClassName, className)} {...props} />;
}

function ContextMenuRadioItem({
    className,
    children,
    inset,
    ...props
}: Styled<ComponentProps<typeof MenuRadioItem>> & { inset?: boolean; children?: ReactNode }) {
    return (
        <MenuRadioItem
            data-inset={inset}
            className={cn(menuCheckItemClassName, className)}
            {...props}
        >
            <MenuItemIndicator keepMounted className={menuItemIndicatorClassName}>
                {(state) => state.checked && <Check />}
            </MenuItemIndicator>
            {children}
        </MenuRadioItem>
    );
}

function ContextMenuSeparator({
    className,
    ...props
}: Styled<ComponentProps<typeof MenuSeparator>>) {
    return <MenuSeparator className={cn(menuSeparatorClassName, className)} {...props} />;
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
