import { Dialog as DialogPrimitive } from "@base-ui/react/dialog";
import { Button } from "@registry/bases/base/ui/button";
import {
    dialogCloseButtonClassName,
    dialogContentClassName,
    dialogDescriptionClassName,
    dialogFooterClassName,
    dialogHeaderClassName,
    dialogOverlayClassName,
    dialogTitleClassName,
} from "@registry/styles/dialog";
import { XClose } from "@untitledui/icons";
import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";

// Gantry passes plain class strings, so state functions are left out.
type Styled<Props> = Omit<Props, "className"> & { className?: string };

function Dialog(props: DialogPrimitive.Root.Props) {
    return <DialogPrimitive.Root data-slot="dialog" {...props} />;
}

function DialogTrigger(props: DialogPrimitive.Trigger.Props) {
    return <DialogPrimitive.Trigger data-slot="dialog-trigger" {...props} />;
}

function DialogPortal(props: DialogPrimitive.Portal.Props) {
    return <DialogPrimitive.Portal data-slot="dialog-portal" {...props} />;
}

function DialogClose(props: DialogPrimitive.Close.Props) {
    return <DialogPrimitive.Close data-slot="dialog-close" {...props} />;
}

function DialogOverlay({ className, ...props }: Styled<DialogPrimitive.Backdrop.Props>) {
    return (
        <DialogPrimitive.Backdrop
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
}: Styled<DialogPrimitive.Popup.Props> & { showCloseButton?: boolean }) {
    return (
        <DialogPortal>
            <DialogOverlay />
            <DialogPrimitive.Popup
                data-slot="dialog-content"
                className={cn(dialogContentClassName, className)}
                {...props}
            >
                {children}
                {showCloseButton && (
                    <DialogPrimitive.Close
                        data-slot="dialog-close"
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
                    </DialogPrimitive.Close>
                )}
            </DialogPrimitive.Popup>
        </DialogPortal>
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
                <DialogPrimitive.Close render={<Button variant="outline" size="md" />}>
                    Close
                </DialogPrimitive.Close>
            )}
        </div>
    );
}

function DialogTitle({ className, ...props }: Styled<DialogPrimitive.Title.Props>) {
    return (
        <DialogPrimitive.Title
            data-slot="dialog-title"
            className={cn(dialogTitleClassName, className)}
            {...props}
        />
    );
}

function DialogDescription({ className, ...props }: Styled<DialogPrimitive.Description.Props>) {
    return (
        <DialogPrimitive.Description
            data-slot="dialog-description"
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
