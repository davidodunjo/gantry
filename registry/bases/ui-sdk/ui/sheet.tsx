import { Button } from "@registry/bases/ui-sdk/ui/button";
import {
    sheetCloseButtonClassName,
    sheetContentClassName,
    sheetDescriptionClassName,
    sheetFooterClassName,
    sheetHeaderClassName,
    sheetOverlayClassName,
    sheetTitleClassName,
} from "@registry/styles/sheet";
import {
    DialogBackdrop,
    DialogClose,
    DialogContent,
    DialogDescription,
    Dialog,
    DialogTitle,
    DialogTrigger,
} from "@ui-sdk/react/dialog";
import { XClose } from "@untitledui/icons";
import type { ComponentProps, ReactNode } from "react";
import { cn } from "@/lib/utils";

// Gantry passes plain class strings, so state functions are left out.
type Styled<Props> = Omit<Props, "className"> & { className?: string };

// A Sheet is a Dialog that slides in from an edge of the screen, as shadcn's is.
function Sheet(props: ComponentProps<typeof Dialog>) {
    return <Dialog {...props} />;
}

function SheetTrigger(props: ComponentProps<typeof DialogTrigger>) {
    return <DialogTrigger {...props} />;
}

function SheetClose(props: ComponentProps<typeof DialogClose>) {
    return <DialogClose {...props} />;
}

// UI SDK puts the dialog above the page itself, so the portal only passes its children through.
function SheetPortal({ children }: { children?: ReactNode }) {
    return children;
}

function SheetOverlay({ className, ...props }: Styled<ComponentProps<typeof DialogBackdrop>>) {
    return <DialogBackdrop className={cn(sheetOverlayClassName, className)} {...props} />;
}

function SheetContent({
    className,
    children,
    side = "right",
    showCloseButton = true,
    ...props
}: Styled<ComponentProps<typeof DialogContent>> & {
    children?: ReactNode;
    side?: "top" | "right" | "bottom" | "left";
    showCloseButton?: boolean;
}) {
    return (
        <>
            <SheetOverlay />
            <DialogContent
                data-side={side}
                className={cn(sheetContentClassName, className)}
                {...props}
            >
                {children}
                {showCloseButton && (
                    <DialogClose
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
                    </DialogClose>
                )}
            </DialogContent>
        </>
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

function SheetTitle({ className, ...props }: Styled<ComponentProps<typeof DialogTitle>>) {
    return <DialogTitle className={cn(sheetTitleClassName, className)} {...props} />;
}

function SheetDescription({
    className,
    ...props
}: Styled<ComponentProps<typeof DialogDescription>>) {
    return <DialogDescription className={cn(sheetDescriptionClassName, className)} {...props} />;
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
