import { toastIconClassName } from "@registry/styles/toast";
import { AlertCircle, AlertTriangle, CheckCircle, InfoCircle, Loading02 } from "@untitledui/icons";

const icons = {
    success: CheckCircle,
    error: AlertCircle,
    warning: AlertTriangle,
    info: InfoCircle,
    loading: Loading02,
};

function isIconType(type: string): type is keyof typeof icons {
    return Object.hasOwn(icons, type);
}

function ToastIcon({ type }: { type?: string }) {
    const Icon = type && isIconType(type) ? icons[type] : undefined;
    if (!Icon) return null;

    return (
        <div data-slot="toast-icon" data-type={type} aria-hidden className={toastIconClassName}>
            <Icon className={type === "loading" ? "animate-spin" : undefined} />
        </div>
    );
}

export default ToastIcon;
