import type { ComponentType, ReactNode } from "react";
import { isValidElement } from "react";

export type IconProp = ComponentType<{ className?: string }> | ReactNode;

function isComponent(icon: IconProp): icon is ComponentType<{ className?: string }> {
    return (
        typeof icon === "function" ||
        (typeof icon === "object" && icon !== null && !isValidElement(icon) && "render" in icon)
    );
}

export function IconSlot({ icon, className }: { icon?: IconProp; className?: string }) {
    if (isComponent(icon)) {
        const Icon = icon;
        return <Icon data-icon="" aria-hidden="true" className={className} />;
    }
    if (isValidElement(icon)) return <span className={className}>{icon}</span>;
    return null;
}
