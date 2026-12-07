import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";
import {
    featuredIconBaseClassName,
    featuredIconIconSizes,
    featuredIconThemes,
    type featuredIconColorNames,
    type featuredIconSizeNames,
    type featuredIconThemeNames,
} from "./featured-icon";
import { IconSlot, type IconProp } from "./icon-slot";

type FeaturedIconProps = Omit<ComponentProps<"div">, "color"> & {
    icon?: IconProp;
    size?: (typeof featuredIconSizeNames)[number];
    color?: (typeof featuredIconColorNames)[number];
    theme?: (typeof featuredIconThemeNames)[number];
};

function FeaturedIcon({
    className,
    icon,
    size = "default",
    color = "default",
    theme = "light",
    children,
    ...props
}: FeaturedIconProps) {
    const look = featuredIconThemes[theme];
    return (
        <div
            data-slot="featured-icon"
            data-theme={theme}
            className={cn(
                featuredIconBaseClassName,
                featuredIconIconSizes[size],
                look.base,
                look.sizes[size],
                look.colors[color],
                className,
            )}
            {...props}
        >
            <IconSlot icon={icon} className="z-1" />
            {children}
        </div>
    );
}

export { FeaturedIcon };
