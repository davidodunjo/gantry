import { createToastManager, Toaster as ToastToaster } from "@registry/bases/ui-sdk/ui/toast";
import { createToaster } from "@ui-sdk/react/toast";
import type { ReactNode } from "react";

// Sonner's API without the sonner package: `toast("Saved")`, `toast.success(...)`, `toast.promise(...)`
// and one <Toaster />, drawn with Gantry's Toast (Untitled UI's notifications). UI SDK's toaster
// already takes sonner's calls; this only renames an action's `onClick` to UI SDK's `onAction`.

type SonnerType = "success" | "error" | "info" | "warning" | "loading";

type SonnerOptions = {
    id?: string;
    description?: ReactNode;
    duration?: number;
    action?: { label: ReactNode; onClick?: () => void };
    onDismiss?: () => void;
};

type PromiseMessage<Value> = ReactNode | ((value: Value) => ReactNode);

const toaster = createToaster<ReactNode>();
const manager = createToastManager(toaster);

function show(type?: SonnerType) {
    return (message: ReactNode, { action, onDismiss, ...options }: SonnerOptions = {}) =>
        toaster({
            ...options,
            title: message,
            type,
            action: action && { label: action.label, onAction: () => action.onClick?.() },
            onDismiss: onDismiss && (() => onDismiss()),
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
    ) => toaster.promise(promise, messages),
    dismiss: (id?: string) => toaster.dismiss(id),
});

function Toaster() {
    return <ToastToaster toastManager={manager} />;
}

export { Toaster, toast };
