import { Drawer as DrawerPrimitive } from "@base-ui/react/drawer";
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
import { type ComponentProps, createContext, useContext, useMemo } from "react";
import { cn } from "@/lib/utils";

// Gantry passes plain class strings, so state functions are left out.
type Styled<Props> = Omit<Props, "className"> & { className?: string };

type DrawerContextValue = {
    hasSnapPoints: boolean;
    modal: DrawerPrimitive.Root.Props["modal"];
    showSwipeHandle: boolean;
    swipeAxis: "x" | "y";
};

const DrawerContext = createContext<DrawerContextValue | null>(null);

function useDrawer() {
    const context = useContext(DrawerContext);
    if (!context) throw new Error("useDrawer must be used within a Drawer.");
    return context;
}

// The motion and stacking below are shadcn's Base UI drawer, unchanged: they drive Base UI's swipe
// variables. Gantry's look comes from the shared styles.
const drawerPopupMotionClassName =
    "pointer-events-auto fixed z-50 m-(--drawer-inset,0px) h-(--drawer-content-height) min-h-0 transform-[translate3d(var(--translate-x,0px),var(--translate-y,0px),0)_scale(var(--stack-scale))] transition-[transform,height,opacity,filter] duration-450 ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform select-none [interpolate-size:allow-keywords] data-nested-drawer-open:overflow-hidden data-nested-drawer-open:brightness-95 after:pointer-events-none after:absolute after:bg-background data-[swipe-axis=x]:after:inset-y-0 data-[swipe-axis=x]:after:w-(--bleed) data-[swipe-axis=y]:after:inset-x-0 data-[swipe-axis=y]:after:h-(--bleed) data-[swipe-direction=down]:after:top-full data-[swipe-direction=left]:after:right-full data-[swipe-direction=right]:after:left-full data-[swipe-direction=up]:after:bottom-full [--drawer-content-height:var(--drawer-height,auto)] data-[swipe-axis=y]:data-snap-points:[--drawer-content-height:100dvh] [--bleed:3rem] [--peek:1rem] [--stack-height:var(--drawer-frontmost-height,var(--drawer-height,0px))] [--stack-peek-offset:max(0px,calc((var(--nested-drawers)-var(--stack-progress))*var(--peek)))] [--stack-progress:clamp(0,var(--drawer-swipe-progress),1)] [--stack-scale-base:max(0,calc(1-(var(--nested-drawers)*var(--stack-step))))] [--stack-scale:clamp(0,calc(var(--stack-scale-base)+(var(--stack-step)*var(--stack-progress))),1)] [--stack-shrink:calc(1-var(--stack-scale))] [--stack-step:0.05] data-ending-style:transform-(--closed-transform) data-ending-style:opacity-[0.9999] data-ending-style:duration-[calc(var(--drawer-swipe-strength)*400ms)] data-nested-drawer-swiping:duration-0 data-ending-style:data-nested-drawer-swiping:duration-[calc(var(--drawer-swipe-strength)*400ms)] data-starting-style:transform-(--closed-transform) data-swiping:duration-0 data-ending-style:data-swiping:duration-[calc(var(--drawer-swipe-strength)*400ms)] data-[swipe-axis=y]:inset-x-0 data-[swipe-axis=y]:data-nested-drawer-open:h-(--stack-height) data-[swipe-axis=x]:inset-y-0 data-[swipe-direction=down]:bottom-0 data-[swipe-direction=down]:origin-bottom data-[swipe-direction=down]:[--closed-transform:translate3d(0,calc(100%+var(--drawer-inset,0px)+2px),0)] data-[swipe-direction=down]:[--translate-y:calc(var(--drawer-snap-point-offset,0px)+var(--drawer-swipe-movement-y)-var(--stack-peek-offset)-(var(--stack-shrink)*var(--stack-height)))] data-[swipe-direction=up]:top-0 data-[swipe-direction=up]:origin-top data-[swipe-direction=up]:[--closed-transform:translate3d(0,calc(-100%-var(--drawer-inset,0px)-2px),0)] data-[swipe-direction=up]:[--translate-y:calc(var(--drawer-snap-point-offset,0px)+var(--drawer-swipe-movement-y)+var(--stack-peek-offset)+(var(--stack-shrink)*var(--stack-height)))] data-[swipe-direction=left]:left-0 data-[swipe-direction=left]:origin-left data-[swipe-direction=left]:[--closed-transform:translate3d(calc(-100%-var(--drawer-inset,0px)-2px),0,0)] data-[swipe-direction=left]:[--translate-x:calc(var(--drawer-swipe-movement-x)+var(--stack-peek-offset)+(var(--stack-shrink)*100%))] data-[swipe-direction=right]:right-0 data-[swipe-direction=right]:origin-right data-[swipe-direction=right]:[--closed-transform:translate3d(calc(100%+var(--drawer-inset,0px)+2px),0,0)] data-[swipe-direction=right]:[--translate-x:calc(var(--drawer-swipe-movement-x)-var(--stack-peek-offset)-(var(--stack-shrink)*100%))]";

const drawerOverlayMotionClassName =
    "fixed inset-0 z-50 min-h-dvh opacity-[max(var(--drawer-overlay-min-opacity,0),calc(1-var(--drawer-swipe-progress)))] transition-opacity duration-450 ease-[cubic-bezier(0.32,0.72,0,1)] select-none data-ending-style:pointer-events-none data-ending-style:opacity-0 data-ending-style:duration-[calc(var(--drawer-swipe-strength)*400ms)] data-snap-points:[--drawer-overlay-min-opacity:0.5] data-starting-style:opacity-0 data-swiping:duration-0 supports-[-webkit-touch-callout:none]:absolute";

function Drawer({
    modal = true,
    showSwipeHandle = false,
    snapPoints,
    swipeDirection = "down",
    ...props
}: DrawerPrimitive.Root.Props & { showSwipeHandle?: boolean }) {
    const hasSnapPoints = snapPoints != null && snapPoints.length > 0;
    const swipeAxis: DrawerContextValue["swipeAxis"] =
        swipeDirection === "left" || swipeDirection === "right" ? "x" : "y";
    const value = useMemo(
        () => ({ hasSnapPoints, modal, showSwipeHandle, swipeAxis }),
        [hasSnapPoints, modal, showSwipeHandle, swipeAxis],
    );

    return (
        <DrawerContext.Provider value={value}>
            <DrawerPrimitive.Root
                data-slot="drawer"
                modal={modal}
                snapPoints={snapPoints}
                swipeDirection={swipeDirection}
                {...props}
            />
        </DrawerContext.Provider>
    );
}

function DrawerTrigger(props: DrawerPrimitive.Trigger.Props) {
    return <DrawerPrimitive.Trigger data-slot="drawer-trigger" {...props} />;
}

function DrawerPortal(props: DrawerPrimitive.Portal.Props) {
    return <DrawerPrimitive.Portal data-slot="drawer-portal" {...props} />;
}

function DrawerClose(props: DrawerPrimitive.Close.Props) {
    return <DrawerPrimitive.Close data-slot="drawer-close" {...props} />;
}

function DrawerOverlay({ className, ...props }: Styled<DrawerPrimitive.Backdrop.Props>) {
    return (
        <DrawerPrimitive.Backdrop
            data-slot="drawer-overlay"
            className={cn(drawerOverlayMotionClassName, drawerOverlayClassName, className)}
            {...props}
        />
    );
}

function DrawerSwipeHandle({ className, ...props }: ComponentProps<"div">) {
    return (
        <div
            data-slot="drawer-swipe-handle"
            aria-hidden="true"
            className={cn(
                drawerHandleClassName,
                "group-data-[swipe-direction=up]/drawer:order-last",
                className,
            )}
            {...props}
        />
    );
}

function DrawerContent({ className, children, ...props }: Styled<DrawerPrimitive.Popup.Props>) {
    const { hasSnapPoints, modal, showSwipeHandle, swipeAxis } = useDrawer();

    return (
        <DrawerPortal>
            {modal === true && <DrawerOverlay data-snap-points={hasSnapPoints ? "" : undefined} />}
            <DrawerPrimitive.Viewport
                data-slot="drawer-viewport"
                data-modal={modal}
                className="pointer-events-none fixed inset-0 z-50 select-none data-[modal=true]:pointer-events-auto"
            >
                <DrawerPrimitive.Popup
                    data-slot="drawer-popup"
                    data-swipe-axis={swipeAxis}
                    data-snap-points={hasSnapPoints ? "" : undefined}
                    className={cn(drawerPopupMotionClassName, drawerSurfaceClassName, className)}
                    {...props}
                >
                    {showSwipeHandle && <DrawerSwipeHandle />}
                    <DrawerPrimitive.Content
                        data-slot="drawer-content"
                        className={cn(
                            drawerBodyClassName,
                            "rounded-[inherit] select-text group-data-swiping/drawer:select-none",
                        )}
                    >
                        {children}
                    </DrawerPrimitive.Content>
                </DrawerPrimitive.Popup>
            </DrawerPrimitive.Viewport>
        </DrawerPortal>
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

function DrawerTitle({ className, ...props }: Styled<DrawerPrimitive.Title.Props>) {
    return (
        <DrawerPrimitive.Title
            data-slot="drawer-title"
            className={cn(drawerTitleClassName, className)}
            {...props}
        />
    );
}

function DrawerDescription({ className, ...props }: Styled<DrawerPrimitive.Description.Props>) {
    return (
        <DrawerPrimitive.Description
            data-slot="drawer-description"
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
