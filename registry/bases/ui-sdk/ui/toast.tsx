import { Button } from "@registry/bases/ui-sdk/ui/button";
import {
    toastActionClassName,
    toastActionsClassName,
    toastBodyClassName,
    toastCloseClassName,
    toastContentClassName,
    toastDescriptionClassName,
    toastSurfaceClassName,
    toastTextClassName,
    toastTitleClassName,
    toastViewportClassName,
} from "@registry/styles/toast";
import ToastIcon from "@registry/styles/toast-icon";
import {
    createToaster,
    ToastAction as ToastActionPrimitive,
    ToastClose as ToastClosePrimitive,
    ToastDescription as ToastDescriptionPrimitive,
    Toast as ToastPrimitive,
    ToastRegion,
    ToastTitle as ToastTitlePrimitive,
} from "@ui-sdk/react/toast";
import { XClose } from "@untitledui/icons";
import { type ComponentProps, type MouseEvent, type ReactNode, useSyncExternalStore } from "react";
import { cn } from "@/lib/utils";

type Styled<Props> = Omit<Props, "className"> & { className?: string };

type Toaster = ReturnType<typeof createToaster<ReactNode>>;
type ToastType = "default" | "success" | "error" | "info" | "warning" | "loading";

type ToastAddOptions = {
    id?: string;
    title?: ReactNode;
    description?: ReactNode;
    type?: ToastType;
    timeout?: number;
    priority?: "low" | "high";
    actionProps?: {
        children?: ReactNode;
        onClick?: (event: MouseEvent<HTMLButtonElement>) => void;
    };
    onClose?: () => void;
    data?: unknown;
};

function toToasterOptions({
    timeout,
    priority,
    actionProps,
    onClose,
    ...options
}: ToastAddOptions) {
    return {
        ...options,
        duration: timeout === 0 ? Infinity : timeout,
        priority: priority === "high" ? ("assertive" as const) : ("polite" as const),
        action: actionProps && {
            label: actionProps.children,
            onAction: (event: Event | undefined) =>
                actionProps.onClick?.(event as unknown as MouseEvent<HTMLButtonElement>),
        },
        onDismiss: onClose,
    };
}

function createToastManager(toaster: Toaster = createToaster<ReactNode>()) {
    return {
        toaster,
        add: (options: ToastAddOptions) => toaster(toToasterOptions(options)),
        close: (id?: string) => toaster.dismiss(id),
        update: (id: string, options: ToastAddOptions) =>
            toaster.update(id, toToasterOptions(options)),
        promise: <Value,>(
            promise: Promise<Value>,
            messages: {
                loading: ToastAddOptions;
                success: ToastAddOptions;
                error: ToastAddOptions;
            },
        ) =>
            toaster.promise(promise, {
                loading: toToasterOptions(messages.loading),
                success: toToasterOptions(messages.success),
                error: toToasterOptions(messages.error),
            }),
    };
}

type ToastManager = ReturnType<typeof createToastManager>;

const toast = createToastManager();

function useToastManager(manager: ToastManager = toast) {
    const toasts = useSyncExternalStore(
        manager.toaster.subscribe,
        manager.toaster.toasts,
        manager.toaster.toasts,
    );
    return { ...manager, toasts };
}

const toastMotionClassName =
    "absolute inset-x-0 bottom-0 z-[calc(100-var(--toast-index))] h-(--toast-height) overflow-hidden [--y:calc(var(--toast-index)*-12px)] [scale:calc(1-var(--toast-index)*0.05)] [translate:var(--toast-swipe-x,0px)_calc(var(--y)+var(--toast-swipe-y,0px))] transition-[translate,scale,opacity,height] duration-400 ease-[cubic-bezier(0.22,1,0.36,1)] not-data-front:not-data-expanded:h-(--toast-front-height) data-expanded:[--y:calc(-1*(var(--toast-offset)+var(--toast-index)*12px))] data-expanded:[scale:1] data-starting-style:transition-none data-starting-style:not-data-front:opacity-0 data-starting-style:data-front:[--y:100%] data-ending-style:opacity-0 data-swiping:transition-none motion-reduce:transition-opacity";

function ToastProvider({ children }: { children?: ReactNode }) {
    return children;
}

function ToastPortal({ children }: { children?: ReactNode }) {
    return children;
}

function ToastViewport({ className, ...props }: Styled<ComponentProps<typeof ToastRegion>>) {
    return (
        <ToastRegion
            side="bottom"
            align="end"
            className={cn(
                toastViewportClassName,
                "h-(--toast-front-height) data-expanded:h-[calc(var(--toast-stack-height)+(var(--toast-count)-1)*12px)]",
                className,
            )}
            {...props}
        />
    );
}

function Toast({ className, ...props }: Styled<ComponentProps<typeof ToastPrimitive>>) {
    return (
        <ToastPrimitive
            className={cn(toastMotionClassName, toastSurfaceClassName, className)}
            {...props}
        />
    );
}

function ToastContent({ className, ...props }: ComponentProps<"div">) {
    return (
        <div
            data-slot="toast-content"
            className={cn(toastContentClassName, className)}
            {...props}
        />
    );
}

function ToastTitle({ className, ...props }: Styled<ComponentProps<typeof ToastTitlePrimitive>>) {
    return <ToastTitlePrimitive className={cn(toastTitleClassName, className)} {...props} />;
}

function ToastDescription({
    className,
    ...props
}: Styled<ComponentProps<typeof ToastDescriptionPrimitive>>) {
    return (
        <ToastDescriptionPrimitive
            className={cn(toastDescriptionClassName, className)}
            {...props}
        />
    );
}

function ToastAction({ className, ...props }: Styled<ComponentProps<typeof ToastActionPrimitive>>) {
    return <ToastActionPrimitive className={cn(toastActionClassName, className)} {...props} />;
}

function ToastClose({
    className,
    children,
    ...props
}: Styled<ComponentProps<typeof ToastClosePrimitive>>) {
    return (
        <ToastClosePrimitive
            aria-label="Close"
            render={<Button variant="ghost" size="icon" />}
            className={cn(toastCloseClassName, className)}
            {...props}
        >
            {children ?? <XClose />}
        </ToastClosePrimitive>
    );
}

function Toaster({
    children,
    toastManager = toast,
}: {
    children?: ReactNode;
    toastManager?: ToastManager;
}) {
    return (
        <>
            {children}
            <ToastViewport toaster={toastManager.toaster}>
                {(item) => (
                    <Toast>
                        <ToastContent>
                            <ToastIcon type={item.type} />
                            <div className={toastBodyClassName}>
                                <div className={toastTextClassName}>
                                    <ToastTitle />
                                    <ToastDescription />
                                </div>
                                <div className={toastActionsClassName}>
                                    {item.action && <ToastAction />}
                                </div>
                            </div>
                            <ToastClose />
                        </ToastContent>
                    </Toast>
                )}
            </ToastViewport>
        </>
    );
}

export {
    Toast,
    ToastAction,
    ToastClose,
    ToastContent,
    ToastDescription,
    Toaster,
    ToastPortal,
    ToastProvider,
    ToastTitle,
    ToastViewport,
    createToastManager,
    toast,
    useToastManager,
};
