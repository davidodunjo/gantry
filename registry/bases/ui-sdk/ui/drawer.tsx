import {
    drawerBodyClassName,
    drawerDescriptionClassName,
    drawerFooterClassName,
    drawerHandleClassName,
    drawerHeaderClassName,
    drawerOverlayClassName,
    drawerSurfaceClassName,
    drawerTitleClassName,
} from "@registry/styles/drawer";
import {
    DrawerBackdrop,
    DrawerClose as DrawerClosePrimitive,
    DrawerContent as DrawerContentPrimitive,
    DrawerDescription as DrawerDescriptionPrimitive,
    Drawer as DrawerPrimitive,
    DrawerTitle as DrawerTitlePrimitive,
    DrawerTrigger as DrawerTriggerPrimitive,
} from "@ui-sdk/react/drawer";
import { type ComponentProps, createContext, type ReactNode, useContext } from "react";
import { cn } from "@/lib/utils";

// Gantry passes plain class strings, so state functions are left out.
type Styled<Props> = Omit<Props, "className"> & { className?: string };

type SwipeDirection = "up" | "down" | "left" | "right";

// shadcn names the edge by the swipe that closes the drawer; UI SDK names the edge itself.
const sideBySwipeDirection = { down: "bottom", up: "top", left: "left", right: "right" } as const;

const DrawerContext = createContext<{ showSwipeHandle: boolean }>({ showSwipeHandle: false });

function Drawer({
    swipeDirection = "down",
    showSwipeHandle = false,
    ...props
}: Omit<ComponentProps<typeof DrawerPrimitive>, "side"> & {
    swipeDirection?: SwipeDirection;
    showSwipeHandle?: boolean;
}) {
    return (
        <DrawerContext.Provider value={{ showSwipeHandle }}>
            <DrawerPrimitive
                side={sideBySwipeDirection[swipeDirection]}
                preventEdgeSwipe={swipeDirection === "left" || swipeDirection === "right"}
                {...props}
            />
        </DrawerContext.Provider>
    );
}

function DrawerTrigger(props: ComponentProps<typeof DrawerTriggerPrimitive>) {
    return <DrawerTriggerPrimitive {...props} />;
}

// UI SDK puts the drawer above the page itself, so the portal only passes its children through.
function DrawerPortal({ children }: { children?: ReactNode }) {
    return children;
}

function DrawerClose(props: ComponentProps<typeof DrawerClosePrimitive>) {
    return <DrawerClosePrimitive {...props} />;
}

// UI SDK manages the backdrop's opacity as the drawer moves; Gantry gives it the colour.
function DrawerOverlay({ className, ...props }: Styled<ComponentProps<typeof DrawerBackdrop>>) {
    return <DrawerBackdrop className={cn(drawerOverlayClassName, className)} {...props} />;
}

// Decorative: UI SDK drags from anywhere on the sheet. Its own DrawerHandle is a button for snap points.
function DrawerSwipeHandle({ className, ...props }: ComponentProps<"div">) {
    return (
        <div
            data-slot="drawer-swipe-handle"
            aria-hidden="true"
            className={cn(
                drawerHandleClassName,
                "group-data-[side=top]/drawer:order-last",
                className,
            )}
            {...props}
        />
    );
}

function DrawerContent({
    className,
    children,
    ...props
}: Styled<ComponentProps<typeof DrawerContentPrimitive>> & { children?: ReactNode }) {
    const { showSwipeHandle } = useContext(DrawerContext);

    return (
        <>
            <DrawerOverlay />
            <DrawerContentPrimitive className={cn(drawerSurfaceClassName, className)} {...props}>
                {showSwipeHandle && <DrawerSwipeHandle />}
                <div className={drawerBodyClassName}>{children}</div>
            </DrawerContentPrimitive>
        </>
    );
}

function DrawerHeader({ className, ...props }: ComponentProps<"div">) {
    return (
        <div
            data-slot="drawer-header"
            className={cn(drawerHeaderClassName, className)}
            {...props}
        />
    );
}

function DrawerFooter({ className, ...props }: ComponentProps<"div">) {
    return (
        <div
            data-slot="drawer-footer"
            className={cn(drawerFooterClassName, className)}
            {...props}
        />
    );
}

function DrawerTitle({ className, ...props }: Styled<ComponentProps<typeof DrawerTitlePrimitive>>) {
    return <DrawerTitlePrimitive className={cn(drawerTitleClassName, className)} {...props} />;
}

function DrawerDescription({
    className,
    ...props
}: Styled<ComponentProps<typeof DrawerDescriptionPrimitive>>) {
    return (
        <DrawerDescriptionPrimitive
            className={cn(drawerDescriptionClassName, className)}
            {...props}
        />
    );
}

export {
    Drawer,
    DrawerClose,
    DrawerContent,
    DrawerDescription,
    DrawerFooter,
    DrawerHeader,
    DrawerOverlay,
    DrawerPortal,
    DrawerSwipeHandle,
    DrawerTitle,
    DrawerTrigger,
};
