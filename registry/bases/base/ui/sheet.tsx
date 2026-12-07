import { Dialog as SheetPrimitive } from "@base-ui/react/dialog";
import { Button } from "@registry/bases/base/ui/button";
import {
    sheetCloseButtonClassName,
    sheetContentClassName,
    sheetDescriptionClassName,
    sheetFooterClassName,
    sheetHeaderClassName,
    sheetOverlayClassName,
    sheetTitleClassName,
} from "@registry/styles/sheet";
import { XClose } from "@untitledui/icons";
import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";

// Gantry passes plain class strings, so state functions are left out.
type Styled<Props> = Omit<Props, "className"> & { className?: string };

// A Sheet is a Dialog that slides in from an edge of the screen, as shadcn's is.
function Sheet(props: SheetPrimitive.Root.Props) {
    return <SheetPrimitive.Root data-slot="sheet" {...props} />;
}

function SheetTrigger(props: SheetPrimitive.Trigger.Props) {
    return <SheetPrimitive.Trigger data-slot="sheet-trigger" {...props} />;
}

function SheetClose(props: SheetPrimitive.Close.Props) {
    return <SheetPrimitive.Close data-slot="sheet-close" {...props} />;
}

function SheetPortal(props: SheetPrimitive.Portal.Props) {
    return <SheetPrimitive.Portal data-slot="sheet-portal" {...props} />;
}

function SheetOverlay({ className, ...props }: Styled<SheetPrimitive.Backdrop.Props>) {
    return (
        <SheetPrimitive.Backdrop
            data-slot="sheet-overlay"
            className={cn(sheetOverlayClassName, className)}
            {...props}
        />
    );
}

function SheetContent({
    className,
    children,
    side = "right",
    showCloseButton = true,
    ...props
}: Styled<SheetPrimitive.Popup.Props> & {
    side?: "top" | "right" | "bottom" | "left";
    showCloseButton?: boolean;
}) {
    return (
        <SheetPortal>
            <SheetOverlay />
            <SheetPrimitive.Popup
                data-slot="sheet-content"
                data-side={side}
                className={cn(sheetContentClassName, className)}
                {...props}
            >
                {children}
                {showCloseButton && (
                    <SheetPrimitive.Close
                        data-slot="sheet-close"
                        aria-label="Close"
                        render={
                            <Button
                                variant="ghost"
                                size="icon"
                                className={sheetCloseButtonClassName}
                            />
                        }
                    >
                        <XClose />
                    </SheetPrimitive.Close>
                )}
            </SheetPrimitive.Popup>
        </SheetPortal>
    );
}

function SheetHeader({ className, ...props }: ComponentProps<"div">) {
    return (
        <div data-slot="sheet-header" className={cn(sheetHeaderClassName, className)} {...props} />
    );
}

function SheetFooter({ className, ...props }: ComponentProps<"div">) {
    return (
        <div data-slot="sheet-footer" className={cn(sheetFooterClassName, className)} {...props} />
    );
}

function SheetTitle({ className, ...props }: Styled<SheetPrimitive.Title.Props>) {
    return (
        <SheetPrimitive.Title
            data-slot="sheet-title"
            className={cn(sheetTitleClassName, className)}
            {...props}
        />
    );
}

function SheetDescription({ className, ...props }: Styled<SheetPrimitive.Description.Props>) {
    return (
        <SheetPrimitive.Description
            data-slot="sheet-description"
            className={cn(sheetDescriptionClassName, className)}
            {...props}
        />
    );
}

export {
    Sheet,
    SheetClose,
    SheetContent,
    SheetDescription,
    SheetFooter,
    SheetHeader,
    SheetOverlay,
    SheetPortal,
    SheetTitle,
    SheetTrigger,
};
