import { ContextMenu as ContextMenuPrimitive } from "@base-ui/react/context-menu";
import { cn } from "cn";
import type { ComponentProps } from "react";
import {
    DropdownMenuCheckboxItem,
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
    menuPopupClassName,
} from "@/components/ui/dropdown-menu";

function ContextMenu({ ...props }: ContextMenuPrimitive.Root.Props) {
    return <ContextMenuPrimitive.Root data-slot="context-menu" {...props} />;
}

function ContextMenuPortal({ ...props }: ComponentProps<typeof DropdownMenuPortal>) {
    return <DropdownMenuPortal data-slot="context-menu-portal" {...props} />;
}

function ContextMenuTrigger({ className, ...props }: ContextMenuPrimitive.Trigger.Props) {
    return (
        <ContextMenuPrimitive.Trigger
            data-slot="context-menu-trigger"
            className={cn("select-none", className)}
            {...props}
        />
    );
}

function ContextMenuContent({
    className,
    align = "start",
    alignOffset = 4,
    side = "right",
    sideOffset = 0,
    ...props
}: ContextMenuPrimitive.Popup.Props &
    Pick<ContextMenuPrimitive.Positioner.Props, "align" | "alignOffset" | "side" | "sideOffset">) {
    return (
        <ContextMenuPrimitive.Portal>
            <ContextMenuPrimitive.Positioner
                className="isolate z-50 outline-none"
                align={align}
                alignOffset={alignOffset}
                side={side}
                sideOffset={sideOffset}
            >
                <ContextMenuPrimitive.Popup
                    data-slot="context-menu-content"
                    className={cn(menuPopupClassName, className)}
                    {...props}
                />
            </ContextMenuPrimitive.Positioner>
        </ContextMenuPrimitive.Portal>
    );
}

function ContextMenuGroup({ ...props }: ComponentProps<typeof DropdownMenuGroup>) {
    return <DropdownMenuGroup data-slot="context-menu-group" {...props} />;
}

function ContextMenuLabel({ ...props }: ComponentProps<typeof DropdownMenuLabel>) {
    return <DropdownMenuLabel data-slot="context-menu-label" {...props} />;
}

function ContextMenuItem({ ...props }: ComponentProps<typeof DropdownMenuItem>) {
    return <DropdownMenuItem data-slot="context-menu-item" {...props} />;
}

function ContextMenuSub({ ...props }: ComponentProps<typeof DropdownMenuSub>) {
    return <DropdownMenuSub data-slot="context-menu-sub" {...props} />;
}

function ContextMenuSubTrigger({ ...props }: ComponentProps<typeof DropdownMenuSubTrigger>) {
    return <DropdownMenuSubTrigger data-slot="context-menu-sub-trigger" {...props} />;
}

function ContextMenuSubContent({ ...props }: ComponentProps<typeof DropdownMenuSubContent>) {
    return <DropdownMenuSubContent data-slot="context-menu-sub-content" {...props} />;
}

function ContextMenuCheckboxItem({ ...props }: ComponentProps<typeof DropdownMenuCheckboxItem>) {
    return <DropdownMenuCheckboxItem data-slot="context-menu-checkbox-item" {...props} />;
}

function ContextMenuRadioGroup({ ...props }: ComponentProps<typeof DropdownMenuRadioGroup>) {
    return <DropdownMenuRadioGroup data-slot="context-menu-radio-group" {...props} />;
}

function ContextMenuRadioItem({ ...props }: ComponentProps<typeof DropdownMenuRadioItem>) {
    return <DropdownMenuRadioItem data-slot="context-menu-radio-item" {...props} />;
}

function ContextMenuSeparator({ ...props }: ComponentProps<typeof DropdownMenuSeparator>) {
    return <DropdownMenuSeparator data-slot="context-menu-separator" {...props} />;
}

function ContextMenuShortcut({ ...props }: ComponentProps<typeof DropdownMenuShortcut>) {
    return <DropdownMenuShortcut data-slot="context-menu-shortcut" {...props} />;
}

export {
    ContextMenu,
    ContextMenuTrigger,
    ContextMenuContent,
    ContextMenuItem,
    ContextMenuCheckboxItem,
    ContextMenuRadioItem,
    ContextMenuLabel,
    ContextMenuSeparator,
    ContextMenuShortcut,
    ContextMenuGroup,
    ContextMenuPortal,
    ContextMenuSub,
    ContextMenuSubContent,
    ContextMenuSubTrigger,
    ContextMenuRadioGroup,
};
