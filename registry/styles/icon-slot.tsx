import type { ComponentType, ReactNode } from "react";
import { isValidElement } from "react";

export type IconProp = ComponentType<{ className?: string }> | ReactNode;

// Icons arrive as a component (`icon={Home01}`) or as an element (`icon={<Home01 />}`). A component
// gets `data-icon` so its parent can size and colour it; an element is wrapped so it can too.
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
