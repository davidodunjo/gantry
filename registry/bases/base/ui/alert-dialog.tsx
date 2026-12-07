import { AlertDialog as AlertDialogPrimitive } from "@base-ui/react/alert-dialog";
import { Button } from "@registry/bases/base/ui/button";
import {
    alertDialogContentClassName,
    alertDialogDescriptionClassName,
    alertDialogFooterClassName,
    alertDialogHeaderClassName,
    alertDialogMediaClassName,
    alertDialogOverlayClassName,
    alertDialogTitleClassName,
} from "@registry/styles/alert-dialog";
import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";

// Gantry passes plain class strings, so state functions are left out.
type Styled<Props> = Omit<Props, "className"> & { className?: string };

type ActionProps = AlertDialogPrimitive.Close.Props &
    Pick<ComponentProps<typeof Button>, "variant" | "size">;

function AlertDialog(props: AlertDialogPrimitive.Root.Props) {
    return <AlertDialogPrimitive.Root data-slot="alert-dialog" {...props} />;
}

function AlertDialogTrigger(props: AlertDialogPrimitive.Trigger.Props) {
    return <AlertDialogPrimitive.Trigger data-slot="alert-dialog-trigger" {...props} />;
}

function AlertDialogPortal(props: AlertDialogPrimitive.Portal.Props) {
    return <AlertDialogPrimitive.Portal data-slot="alert-dialog-portal" {...props} />;
}

function AlertDialogOverlay({ className, ...props }: Styled<AlertDialogPrimitive.Backdrop.Props>) {
    return (
        <AlertDialogPrimitive.Backdrop
            data-slot="alert-dialog-overlay"
            className={cn(alertDialogOverlayClassName, className)}
            {...props}
        />
    );
}

function AlertDialogContent({ className, ...props }: Styled<AlertDialogPrimitive.Popup.Props>) {
    return (
        <AlertDialogPortal>
            <AlertDialogOverlay />
            <AlertDialogPrimitive.Popup
                data-slot="alert-dialog-content"
                className={cn(alertDialogContentClassName, className)}
                {...props}
            />
        </AlertDialogPortal>
    );
}

function AlertDialogHeader({ className, ...props }: ComponentProps<"div">) {
    return (
        <div
            data-slot="alert-dialog-header"
            className={cn(alertDialogHeaderClassName, className)}
            {...props}
        />
    );
}

function AlertDialogFooter({ className, ...props }: ComponentProps<"div">) {
    return (
        <div
            data-slot="alert-dialog-footer"
            className={cn(alertDialogFooterClassName, className)}
            {...props}
        />
    );
}

function AlertDialogMedia({
    className,
    variant = "default",
    ...props
}: ComponentProps<"div"> & { variant?: "default" | "destructive" }) {
    return (
        <div
            data-slot="alert-dialog-media"
            data-variant={variant}
            className={cn(alertDialogMediaClassName, className)}
            {...props}
        />
    );
}

function AlertDialogTitle({ className, ...props }: Styled<AlertDialogPrimitive.Title.Props>) {
    return (
        <AlertDialogPrimitive.Title
            data-slot="alert-dialog-title"
            className={cn(alertDialogTitleClassName, className)}
            {...props}
        />
    );
}

function AlertDialogDescription({
    className,
    ...props
}: Styled<AlertDialogPrimitive.Description.Props>) {
    return (
        <AlertDialogPrimitive.Description
            data-slot="alert-dialog-description"
            className={cn(alertDialogDescriptionClassName, className)}
            {...props}
        />
    );
}

// The main action closes the dialog, as shadcn's does; run the work in onClick. Buttons are xs,
// natural width, as in Dialog's Tight footer.
function AlertDialogAction({ variant = "default", size = "xs", ...props }: ActionProps) {
    return (
        <AlertDialogPrimitive.Close
            data-slot="alert-dialog-action"
            render={<Button variant={variant} size={size} />}
            {...props}
        />
    );
}

function AlertDialogCancel({ variant = "outline", size = "xs", ...props }: ActionProps) {
    return (
        <AlertDialogPrimitive.Close
            data-slot="alert-dialog-cancel"
            render={<Button variant={variant} size={size} />}
            {...props}
        />
    );
}

export {
    AlertDialog,
    AlertDialogAction,
    AlertDialogCancel,
    AlertDialogContent,
    AlertDialogDescription,
    AlertDialogFooter,
    AlertDialogHeader,
    AlertDialogMedia,
    AlertDialogOverlay,
    AlertDialogPortal,
    AlertDialogTitle,
    AlertDialogTrigger,
};
