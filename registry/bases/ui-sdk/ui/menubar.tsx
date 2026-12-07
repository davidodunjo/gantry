import {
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
} from "@registry/bases/ui-sdk/ui/dropdown-menu";
import {
    menubarClassName,
    menubarContentAlignOffset,
    menubarContentSideOffset,
    menubarTriggerClassName,
} from "@registry/styles/menubar";
import { Menubar as MenubarPrimitive } from "@ui-sdk/react/menubar";
import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";

// Gantry passes plain class strings, so state functions are left out.
type Styled<Props> = Omit<Props, "className"> & { className?: string };

// The menus are Dropdown Menus, as shadcn's are; the bar links their triggers for arrow keys.
function Menubar({ className, ...props }: Styled<ComponentProps<typeof MenubarPrimitive>>) {
    return (
        <MenubarPrimitive
            data-slot="menubar"
            className={cn(menubarClassName, className)}
            {...props}
        />
    );
}

function MenubarMenu(props: ComponentProps<typeof DropdownMenu>) {
    return <DropdownMenu data-slot="menubar-menu" {...props} />;
}

function MenubarTrigger({
    className,
    ...props
}: Styled<ComponentProps<typeof DropdownMenuTrigger>>) {
    return (
        <DropdownMenuTrigger
            data-slot="menubar-trigger"
            className={cn(menubarTriggerClassName, className)}
            {...props}
        />
    );
}

function MenubarContent({
    align = "start",
    alignOffset = menubarContentAlignOffset,
    sideOffset = menubarContentSideOffset,
    ...props
}: ComponentProps<typeof DropdownMenuContent>) {
    return (
        <DropdownMenuContent
            data-slot="menubar-content"
            align={align}
            alignOffset={alignOffset}
            sideOffset={sideOffset}
            {...props}
        />
    );
}

export {
    Menubar,
    DropdownMenuCheckboxItem as MenubarCheckboxItem,
    MenubarContent,
    DropdownMenuGroup as MenubarGroup,
    DropdownMenuItem as MenubarItem,
    DropdownMenuLabel as MenubarLabel,
    MenubarMenu,
    DropdownMenuPortal as MenubarPortal,
    DropdownMenuRadioGroup as MenubarRadioGroup,
    DropdownMenuRadioItem as MenubarRadioItem,
    DropdownMenuSeparator as MenubarSeparator,
    DropdownMenuShortcut as MenubarShortcut,
    DropdownMenuSub as MenubarSub,
    DropdownMenuSubContent as MenubarSubContent,
    DropdownMenuSubTrigger as MenubarSubTrigger,
    MenubarTrigger,
};
