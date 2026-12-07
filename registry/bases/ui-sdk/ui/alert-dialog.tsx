import { Button } from "@registry/bases/ui-sdk/ui/button";
import {
    alertDialogContentClassName,
    alertDialogDescriptionClassName,
    alertDialogFooterClassName,
    alertDialogHeaderClassName,
    alertDialogMediaClassName,
    alertDialogOverlayClassName,
    alertDialogTitleClassName,
} from "@registry/styles/alert-dialog";
import {
    AlertDialogBackdrop,
    AlertDialogClose,
    AlertDialogContent as AlertDialogContentPrimitive,
    AlertDialogDescription as AlertDialogDescriptionPrimitive,
    AlertDialog as AlertDialogPrimitive,
    AlertDialogTitle as AlertDialogTitlePrimitive,
    AlertDialogTrigger as AlertDialogTriggerPrimitive,
} from "@ui-sdk/react/alert-dialog";
import type { ComponentProps, ReactNode } from "react";
import { cn } from "@/lib/utils";

// Gantry passes plain class strings, so state functions are left out.
type Styled<Props> = Omit<Props, "className"> & { className?: string };

type ActionProps = ComponentProps<typeof AlertDialogClose> &
    Pick<ComponentProps<typeof Button>, "variant" | "size">;

function AlertDialog(props: ComponentProps<typeof AlertDialogPrimitive>) {
    return <AlertDialogPrimitive {...props} />;
}

function AlertDialogTrigger(props: ComponentProps<typeof AlertDialogTriggerPrimitive>) {
    return <AlertDialogTriggerPrimitive {...props} />;
}

// UI SDK puts the dialog above the page itself, so the portal only passes its children through.
function AlertDialogPortal({ children }: { children?: ReactNode }) {
    return children;
}

function AlertDialogOverlay({
    className,
    ...props
}: Styled<ComponentProps<typeof AlertDialogBackdrop>>) {
    return (
        <AlertDialogBackdrop className={cn(alertDialogOverlayClassName, className)} {...props} />
    );
}

function AlertDialogContent({
    className,
    ...props
}: Styled<ComponentProps<typeof AlertDialogContentPrimitive>>) {
    return (
        <>
            <AlertDialogOverlay />
            <AlertDialogContentPrimitive
                className={cn(alertDialogContentClassName, className)}
                {...props}
            />
        </>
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

function AlertDialogTitle({
    className,
    ...props
}: Styled<ComponentProps<typeof AlertDialogTitlePrimitive>>) {
    return (
        <AlertDialogTitlePrimitive
            className={cn(alertDialogTitleClassName, className)}
            {...props}
        />
    );
}

function AlertDialogDescription({
    className,
    ...props
}: Styled<ComponentProps<typeof AlertDialogDescriptionPrimitive>>) {
    return (
        <AlertDialogDescriptionPrimitive
            className={cn(alertDialogDescriptionClassName, className)}
            {...props}
        />
    );
}

// The main action closes the dialog, as shadcn's does; run the work in onClick. Buttons are xs,
// natural width, as in Dialog's Tight footer.
function AlertDialogAction({ variant = "default", size = "xs", ...props }: ActionProps) {
    return <AlertDialogClose render={<Button variant={variant} size={size} />} {...props} />;
}

function AlertDialogCancel({ variant = "outline", size = "xs", ...props }: ActionProps) {
    return <AlertDialogClose render={<Button variant={variant} size={size} />} {...props} />;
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
