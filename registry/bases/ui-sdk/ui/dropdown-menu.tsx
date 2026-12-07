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
    MenuTrigger,
} from "@ui-sdk/react/menu";
import { Check, ChevronRight } from "@untitledui/icons";
import { type ComponentProps, type ReactNode, useId } from "react";
import { cn } from "@/lib/utils";

// Gantry passes plain class strings, so state functions are left out.
type Styled<Props> = Omit<Props, "className"> & { className?: string };

function DropdownMenu(props: ComponentProps<typeof MenuPrimitive>) {
    return <MenuPrimitive {...props} />;
}

// UI SDK puts the menu above the page itself, so the portal only passes its children through.
function DropdownMenuPortal({ children }: { children?: ReactNode }) {
    return children;
}

function DropdownMenuTrigger(props: ComponentProps<typeof MenuTrigger>) {
    return <MenuTrigger {...props} />;
}

function DropdownMenuContent({
    align = "start",
    side = "bottom",
    sideOffset = 4,
    className,
    ...props
}: Styled<ComponentProps<typeof MenuContent>>) {
    return (
        <MenuContent
            align={align}
            side={side}
            sideOffset={sideOffset}
            className={cn(menuContentClassName, className)}
            {...props}
        />
    );
}

function DropdownMenuGroup({ className, ...props }: Styled<ComponentProps<typeof MenuGroup>>) {
    return <MenuGroup className={cn(menuGroupClassName, className)} {...props} />;
}

function DropdownMenuLabel({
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

function DropdownMenuItem({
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

function DropdownMenuSub(props: ComponentProps<typeof MenuSub>) {
    return <MenuSub {...props} />;
}

function DropdownMenuSubTrigger({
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

function DropdownMenuSubContent({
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

function DropdownMenuCheckboxItem({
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

function DropdownMenuRadioGroup({
    className,
    ...props
}: Styled<ComponentProps<typeof MenuRadioGroup>>) {
    return <MenuRadioGroup className={cn(menuGroupClassName, className)} {...props} />;
}

function DropdownMenuRadioItem({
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

function DropdownMenuSeparator({
    className,
    ...props
}: Styled<ComponentProps<typeof MenuSeparator>>) {
    return <MenuSeparator className={cn(menuSeparatorClassName, className)} {...props} />;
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
