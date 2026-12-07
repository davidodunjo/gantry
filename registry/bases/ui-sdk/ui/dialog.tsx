import { Button } from "@registry/bases/ui-sdk/ui/button";
import {
    dialogCloseButtonClassName,
    dialogContentClassName,
    dialogDescriptionClassName,
    dialogFooterClassName,
    dialogHeaderClassName,
    dialogOverlayClassName,
    dialogTitleClassName,
} from "@registry/styles/dialog";
import {
    DialogBackdrop,
    DialogClose as DialogClosePrimitive,
    DialogContent as DialogContentPrimitive,
    DialogDescription as DialogDescriptionPrimitive,
    Dialog as DialogPrimitive,
    DialogTitle as DialogTitlePrimitive,
    DialogTrigger as DialogTriggerPrimitive,
} from "@ui-sdk/react/dialog";
import { XClose } from "@untitledui/icons";
import type { ComponentProps, ReactNode } from "react";
import { cn } from "@/lib/utils";

// Gantry passes plain class strings, so state functions are left out.
type Styled<Props> = Omit<Props, "className"> & { className?: string };

function Dialog(props: ComponentProps<typeof DialogPrimitive>) {
    return <DialogPrimitive {...props} />;
}

function DialogTrigger(props: ComponentProps<typeof DialogTriggerPrimitive>) {
    return <DialogTriggerPrimitive {...props} />;
}

// UI SDK puts the dialog above the page itself, so the portal only passes its children through.
function DialogPortal({ children }: { children?: ReactNode }) {
    return children;
}

function DialogClose(props: ComponentProps<typeof DialogClosePrimitive>) {
    return <DialogClosePrimitive {...props} />;
}

function DialogOverlay({ className, ...props }: Styled<ComponentProps<typeof DialogBackdrop>>) {
    return (
        <DialogBackdrop
            data-slot="dialog-overlay"
            className={cn(dialogOverlayClassName, className)}
            {...props}
        />
    );
}

function DialogContent({
    className,
    children,
    showCloseButton = true,
    ...props
}: Styled<ComponentProps<typeof DialogContentPrimitive>> & {
    children?: ReactNode;
    showCloseButton?: boolean;
}) {
    return (
        <>
            <DialogOverlay />
            <DialogContentPrimitive className={cn(dialogContentClassName, className)} {...props}>
                {children}
                {showCloseButton && (
                    <DialogClosePrimitive
                        aria-label="Close"
                        render={
                            <Button
                                variant="ghost"
                                size="icon"
                                className={dialogCloseButtonClassName}
                            />
                        }
                    >
                        <XClose />
                    </DialogClosePrimitive>
                )}
            </DialogContentPrimitive>
        </>
    );
}

function DialogHeader({ className, ...props }: ComponentProps<"div">) {
    return (
        <div
            data-slot="dialog-header"
            className={cn(dialogHeaderClassName, className)}
            {...props}
        />
    );
}

function DialogFooter({
    className,
    showCloseButton = false,
    children,
    ...props
}: ComponentProps<"div"> & { showCloseButton?: boolean }) {
    return (
        <div data-slot="dialog-footer" className={cn(dialogFooterClassName, className)} {...props}>
            {children}
            {showCloseButton && (
                <DialogClosePrimitive render={<Button variant="outline" size="md" />}>
                    Close
                </DialogClosePrimitive>
            )}
        </div>
    );
}

function DialogTitle({ className, ...props }: Styled<ComponentProps<typeof DialogTitlePrimitive>>) {
    return <DialogTitlePrimitive className={cn(dialogTitleClassName, className)} {...props} />;
}

function DialogDescription({
    className,
    ...props
}: Styled<ComponentProps<typeof DialogDescriptionPrimitive>>) {
    return (
        <DialogDescriptionPrimitive
            className={cn(dialogDescriptionClassName, className)}
            {...props}
        />
    );
}

export {
    Dialog,
    DialogClose,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogOverlay,
    DialogPortal,
    DialogTitle,
    DialogTrigger,
};
