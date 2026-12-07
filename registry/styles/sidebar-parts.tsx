import { buttonVariants } from "@registry/styles/button";
import { ChevronDown, LayoutLeft } from "@untitledui/icons";
import {
    type ComponentProps,
    type ReactElement,
    cloneElement,
    createContext,
    useContext,
    useState,
} from "react";
import { cn } from "@/lib/utils";
import {
    type SidebarCollapsible,
    type SidebarSide,
    sidebarClassName,
    sidebarContentClassName,
    sidebarFooterClassName,
    sidebarGroupClassName,
    sidebarGroupContentClassName,
    sidebarGroupLabelClassName,
    sidebarHeaderClassName,
    sidebarInsetClassName,
    sidebarMenuBadgeClassName,
    sidebarMenuButtonClassName,
    sidebarMenuChevronClassName,
    sidebarMenuClassName,
    sidebarMenuItemClassName,
    sidebarMenuSubButtonClassName,
    sidebarMenuSubClassName,
    sidebarMenuSubItemClassName,
    sidebarSeparatorClassName,
    sidebarWrapperClassName,
} from "./sidebar";

// Sidebar has no behaviour a base could swap, so the UI SDK and Base UI versions are the same
// markup. It sits in the page flow (give its parent a height); it is not fixed to the viewport.
type SidebarContextValue = { open: boolean; setOpen: (open: boolean) => void; toggle: () => void };

const SidebarContext = createContext<SidebarContextValue | null>(null);

function useSidebar() {
    const context = useContext(SidebarContext);

    if (!context) {
        throw new Error("useSidebar must be used inside a SidebarProvider.");
    }

    return context;
}

type SidebarProviderProps = ComponentProps<"div"> & {
    open?: boolean;
    defaultOpen?: boolean;
    onOpenChange?: (open: boolean) => void;
};

function SidebarProvider({
    className,
    open: openProp,
    defaultOpen = true,
    onOpenChange,
    ...props
}: SidebarProviderProps) {
    const [inner, setInner] = useState(defaultOpen);
    const open = openProp ?? inner;

    function setOpen(next: boolean) {
        setInner(next);
        onOpenChange?.(next);
    }

    return (
        <SidebarContext.Provider value={{ open, setOpen, toggle: () => setOpen(!open) }}>
            <div
                data-slot="sidebar-wrapper"
                className={cn(sidebarWrapperClassName, className)}
                {...props}
            />
        </SidebarContext.Provider>
    );
}

type SidebarProps = ComponentProps<"aside"> & {
    side?: SidebarSide;
    collapsible?: SidebarCollapsible;
};

function Sidebar({ className, side = "left", collapsible = "icon", ...props }: SidebarProps) {
    const { open } = useSidebar();

    return (
        <aside
            data-slot="sidebar"
            data-side={side}
            data-collapsible={collapsible}
            data-state={open ? "expanded" : "collapsed"}
            className={cn(sidebarClassName, side === "right" && "order-last", className)}
            {...props}
        />
    );
}

// An icon button that opens and closes the sidebar. Wrap it in a Tooltip.
function SidebarTrigger({ className, onClick, children, ...props }: ComponentProps<"button">) {
    const { toggle, open } = useSidebar();

    return (
        <button
            type="button"
            data-slot="sidebar-trigger"
            aria-label="Toggle sidebar"
            aria-expanded={open}
            className={cn(buttonVariants({ variant: "ghost", size: "icon-xs" }), className)}
            onClick={(event) => {
                onClick?.(event);
                toggle();
            }}
            {...props}
        >
            {children ?? <LayoutLeft />}
        </button>
    );
}

function SidebarInset({ className, ...props }: ComponentProps<"main">) {
    return (
        <main
            data-slot="sidebar-inset"
            className={cn(sidebarInsetClassName, className)}
            {...props}
        />
    );
}

function SidebarHeader({ className, ...props }: ComponentProps<"div">) {
    return (
        <div
            data-slot="sidebar-header"
            className={cn(sidebarHeaderClassName, className)}
            {...props}
        />
    );
}

function SidebarContent({ className, ...props }: ComponentProps<"div">) {
    return (
        <div
            data-slot="sidebar-content"
            className={cn(sidebarContentClassName, className)}
            {...props}
        />
    );
}

function SidebarFooter({ className, ...props }: ComponentProps<"div">) {
    return (
        <div
            data-slot="sidebar-footer"
            className={cn(sidebarFooterClassName, className)}
            {...props}
        />
    );
}

function SidebarSeparator({ className, ...props }: ComponentProps<"hr">) {
    return (
        <hr
            data-slot="sidebar-separator"
            className={cn(sidebarSeparatorClassName, "border-0", className)}
            {...props}
        />
    );
}

function SidebarGroup({ className, ...props }: ComponentProps<"div">) {
    return (
        <div
            data-slot="sidebar-group"
            className={cn(sidebarGroupClassName, className)}
            {...props}
        />
    );
}

function SidebarGroupLabel({ className, ...props }: ComponentProps<"div">) {
    return (
        <div
            data-slot="sidebar-group-label"
            className={cn(sidebarGroupLabelClassName, className)}
            {...props}
        />
    );
}

function SidebarGroupContent({ className, ...props }: ComponentProps<"div">) {
    return (
        <div
            data-slot="sidebar-group-content"
            className={cn(sidebarGroupContentClassName, className)}
            {...props}
        />
    );
}

function SidebarMenu({ className, ...props }: ComponentProps<"ul">) {
    return (
        <ul data-slot="sidebar-menu" className={cn(sidebarMenuClassName, className)} {...props} />
    );
}

function SidebarMenuItem({ className, ...props }: ComponentProps<"li">) {
    return (
        <li
            data-slot="sidebar-menu-item"
            className={cn(sidebarMenuItemClassName, className)}
            {...props}
        />
    );
}

type RenderProps = { render?: ReactElement<Record<string, unknown>> };

type SidebarMenuButtonProps = ComponentProps<"button"> &
    RenderProps & { isActive?: boolean; hasSubmenu?: boolean };

// A row: a button by default, or your router's link as `render={<Link to="/" />}`. `isActive`
// marks the current page. With `hasSubmenu` it shows a chevron that flips with `aria-expanded`.
function SidebarMenuButton({
    className,
    render,
    isActive = false,
    hasSubmenu = false,
    children,
    ...props
}: SidebarMenuButtonProps) {
    const merged = {
        "data-slot": "sidebar-menu-button",
        "data-active": isActive ? "" : undefined,
        "aria-current": isActive && render ? ("page" as const) : undefined,
        className: cn(sidebarMenuButtonClassName, className),
        ...props,
    };
    const content = (
        <>
            {children}
            {hasSubmenu && (
                <ChevronDown
                    data-slot="sidebar-menu-chevron"
                    className={sidebarMenuChevronClassName}
                />
            )}
        </>
    );

    return render ? (
        cloneElement(render, merged, content)
    ) : (
        <button type="button" {...merged}>
            {content}
        </button>
    );
}

function SidebarMenuBadge({ className, ...props }: ComponentProps<"span">) {
    return (
        <span
            data-slot="sidebar-menu-badge"
            className={cn(sidebarMenuBadgeClassName, className)}
            {...props}
        />
    );
}

function SidebarMenuSub({ className, ...props }: ComponentProps<"ul">) {
    return (
        <ul
            data-slot="sidebar-menu-sub"
            className={cn(sidebarMenuSubClassName, className)}
            {...props}
        />
    );
}

function SidebarMenuSubItem({ className, ...props }: ComponentProps<"li">) {
    return (
        <li
            data-slot="sidebar-menu-sub-item"
            className={cn(sidebarMenuSubItemClassName, className)}
            {...props}
        />
    );
}

function SidebarMenuSubButton({
    className,
    render,
    isActive = false,
    ...props
}: ComponentProps<"a"> & RenderProps & { isActive?: boolean }) {
    const merged = {
        "data-slot": "sidebar-menu-sub-button",
        "data-active": isActive ? "" : undefined,
        "aria-current": isActive ? ("page" as const) : undefined,
        className: cn(sidebarMenuSubButtonClassName, className),
        ...props,
    };

    // oxlint-disable-next-line jsx-a11y/anchor-has-content -- content arrives through props.
    return render ? cloneElement(render, merged) : <a {...merged} />;
}

export {
    Sidebar,
    SidebarContent,
    SidebarFooter,
    SidebarGroup,
    SidebarGroupContent,
    SidebarGroupLabel,
    SidebarHeader,
    SidebarInset,
    SidebarMenu,
    SidebarMenuBadge,
    SidebarMenuButton,
    SidebarMenuItem,
    SidebarMenuSub,
    SidebarMenuSubButton,
    SidebarMenuSubItem,
    SidebarProvider,
    SidebarSeparator,
    SidebarTrigger,
    useSidebar,
};
