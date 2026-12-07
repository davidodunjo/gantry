import { createToastManager, Toaster as ToastToaster } from "@registry/bases/base/ui/toast";
import type { ReactNode } from "react";

// Sonner's API without the sonner package: `toast("Saved")`, `toast.success(...)`, `toast.promise(...)`
// and one <Toaster />, drawn with Gantry's Toast (Untitled UI's notifications).

type SonnerType = "success" | "error" | "info" | "warning" | "loading";

type SonnerOptions = {
    id?: string;
    description?: ReactNode;
    duration?: number;
    action?: { label: ReactNode; onClick?: () => void };
    onDismiss?: () => void;
};

type PromiseMessage<Value> = ReactNode | ((value: Value) => ReactNode);

const manager = createToastManager();

function show(type?: SonnerType) {
    return (
        message: ReactNode,
        { id, description, duration, action, onDismiss }: SonnerOptions = {},
    ) =>
        manager.add({
            id,
            title: message,
            description,
            type,
            timeout: duration === Infinity ? 0 : duration,
            actionProps: action && { children: action.label, onClick: action.onClick },
            onClose: onDismiss,
        });
}

const toast = Object.assign(show(), {
    success: show("success"),
    error: show("error"),
    info: show("info"),
    warning: show("warning"),
    loading: show("loading"),
    promise: <Value,>(
        promise: Promise<Value>,
        messages: {
            loading: ReactNode;
            success: PromiseMessage<Value>;
            error: PromiseMessage<unknown>;
        },
    ) =>
        manager.promise(promise, {
            loading: { title: messages.loading },
            success: (value: Value) => ({
                title:
                    typeof messages.success === "function"
                        ? messages.success(value)
                        : messages.success,
            }),
            error: (error: unknown) => ({
                title:
                    typeof messages.error === "function" ? messages.error(error) : messages.error,
            }),
        }),
    dismiss: (id?: string) => (id ? manager.close(id) : manager.close()),
});

function Toaster() {
    return <ToastToaster toastManager={manager} />;
}

export { Toaster, toast };
