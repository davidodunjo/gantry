import { Toast as ToastPrimitive } from "@base-ui/react/toast";
import { Button } from "@registry/bases/base/ui/button";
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
import { XClose } from "@untitledui/icons";
import { cn } from "@/lib/utils";

// Gantry passes plain class strings, so state functions are left out.
type Styled<Props> = Omit<Props, "className"> & { className?: string };

// The app's toasts: `toast.add({ title, description, type })` from anywhere, shown by <Toaster />.
const toast = ToastPrimitive.createToastManager();

// shadcn's Base UI stacking and swiping, unchanged: they drive Base UI's toast variables.
const toastMotionClassName =
    "pointer-events-auto absolute right-0 bottom-0 z-[calc(1000-var(--toast-index))] w-full origin-bottom will-change-transform [--gap:0.75rem] [--height:var(--toast-frontmost-height,var(--toast-height))] [--offset-y:calc(var(--toast-offset-y)*-1+calc(var(--toast-index)*var(--gap)*-1)+var(--toast-swipe-movement-y))] [--peek:0.75rem] [--scale:calc(max(0,1-(var(--toast-index)*0.1)))] [--shrink:calc(1-var(--scale))] h-(--height) [transform:translateX(var(--toast-swipe-movement-x))_translateY(calc(var(--toast-swipe-movement-y)-(var(--toast-index)*var(--peek))-(var(--shrink)*var(--height))))_scale(var(--scale))] [transition:transform_500ms_cubic-bezier(0.22,1,0.36,1),opacity_500ms,height_150ms] after:absolute after:top-full after:left-0 after:h-[calc(var(--gap)+1px)] after:w-full after:content-[''] data-expanded:h-(--toast-height) data-expanded:[transform:translateX(var(--toast-swipe-movement-x))_translateY(var(--offset-y))] data-limited:opacity-0 data-starting-style:[transform:translateY(150%)] [&[data-ending-style]:not([data-limited]):not([data-swipe-direction])]:[transform:translateY(150%)] data-ending-style:data-[swipe-direction=down]:[transform:translateY(calc(var(--toast-swipe-movement-y)+150%))] data-ending-style:data-[swipe-direction=left]:[transform:translateX(calc(var(--toast-swipe-movement-x)-150%))_translateY(var(--offset-y))] data-ending-style:data-[swipe-direction=right]:[transform:translateX(calc(var(--toast-swipe-movement-x)+150%))_translateY(var(--offset-y))] data-ending-style:data-[swipe-direction=up]:[transform:translateY(calc(var(--toast-swipe-movement-y)-150%))] motion-reduce:[transition:opacity_200ms]";

function ToastProvider(props: ToastPrimitive.Provider.Props) {
    return <ToastPrimitive.Provider {...props} />;
}

function ToastPortal(props: ToastPrimitive.Portal.Props) {
    return <ToastPrimitive.Portal data-slot="toast-portal" {...props} />;
}

function ToastViewport({ className, ...props }: Styled<ToastPrimitive.Viewport.Props>) {
    return (
        <ToastPrimitive.Viewport
            data-slot="toast-viewport"
            className={cn("pointer-events-none", toastViewportClassName, className)}
            {...props}
        />
    );
}

function Toast({ className, ...props }: Styled<ToastPrimitive.Root.Props>) {
    return (
        <ToastPrimitive.Root
            data-slot="toast"
            className={cn(toastMotionClassName, toastSurfaceClassName, className)}
            {...props}
        />
    );
}

function ToastContent({ className, ...props }: Styled<ToastPrimitive.Content.Props>) {
    return (
        <ToastPrimitive.Content
            data-slot="toast-content"
            className={cn(
                toastContentClassName,
                "transition-opacity duration-250 data-behind:opacity-0 data-expanded:opacity-100",
                className,
            )}
            {...props}
        />
    );
}

function ToastTitle({ className, ...props }: Styled<ToastPrimitive.Title.Props>) {
    return (
        <ToastPrimitive.Title
            data-slot="toast-title"
            className={cn(toastTitleClassName, className)}
            {...props}
        />
    );
}

function ToastDescription({ className, ...props }: Styled<ToastPrimitive.Description.Props>) {
    return (
        <ToastPrimitive.Description
            data-slot="toast-description"
            className={cn(toastDescriptionClassName, className)}
            {...props}
        />
    );
}

function ToastAction({ className, ...props }: Styled<ToastPrimitive.Action.Props>) {
    return (
        <ToastPrimitive.Action
            data-slot="toast-action"
            className={cn(toastActionClassName, className)}
            {...props}
        />
    );
}

function ToastClose({ className, children, ...props }: Styled<ToastPrimitive.Close.Props>) {
    return (
        <ToastPrimitive.Close
            data-slot="toast-close"
            aria-label="Close"
            render={<Button variant="ghost" size="icon" />}
            className={cn(toastCloseClassName, className)}
            {...props}
        >
            {children ?? <XClose />}
        </ToastPrimitive.Close>
    );
}

function ToastList() {
    const { toasts } = ToastPrimitive.useToastManager();

    return toasts.map((item) => (
        <Toast key={item.id} toast={item}>
            <ToastContent>
                <ToastIcon type={item.type} />
                <div className={toastBodyClassName}>
                    <div className={toastTextClassName}>
                        <ToastTitle />
                        <ToastDescription />
                    </div>
                    <div className={toastActionsClassName}>
                        {item.actionProps && <ToastAction />}
                    </div>
                </div>
                <ToastClose />
            </ToastContent>
        </Toast>
    ));
}

function Toaster({ children, toastManager = toast, ...props }: ToastPrimitive.Provider.Props) {
    return (
        <ToastProvider toastManager={toastManager} {...props}>
            {children}
            <ToastPortal>
                <ToastViewport>
                    <ToastList />
                </ToastViewport>
            </ToastPortal>
        </ToastProvider>
    );
}

const createToastManager = ToastPrimitive.createToastManager;
const useToastManager = ToastPrimitive.useToastManager;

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
