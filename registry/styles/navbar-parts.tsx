import { type ComponentProps, type ReactElement, cloneElement } from "react";
import { cn } from "@/lib/utils";
import {
    navbarActionsClassName,
    navbarBrandClassName,
    navbarClassName,
    navbarIconItemClassName,
    navbarItemClassName,
    navbarListClassName,
    navbarNavClassName,
    navbarRowClassName,
} from "./navbar";

function Navbar({ className, ...props }: ComponentProps<"header">) {
    return <header data-slot="navbar" className={cn(navbarClassName, className)} {...props} />;
}

function NavbarRow({
    className,
    row = "primary",
    ...props
}: ComponentProps<"div"> & { row?: "primary" | "secondary" }) {
    return (
        <div
            data-slot="navbar-row"
            data-row={row}
            className={cn(navbarRowClassName, className)}
            {...props}
        />
    );
}

function NavbarBrand({ className, ...props }: ComponentProps<"a">) {
    return (
        // oxlint-disable-next-line jsx-a11y/anchor-has-content -- content arrives through props.
        <a data-slot="navbar-brand" className={cn(navbarBrandClassName, className)} {...props} />
    );
}

function NavbarNav({ className, children, ...props }: ComponentProps<"nav">) {
    return (
        <nav data-slot="navbar-nav" className={cn(navbarNavClassName, className)} {...props}>
            <ul className={navbarListClassName}>{children}</ul>
        </nav>
    );
}

function NavbarItem({ className, ...props }: ComponentProps<"li">) {
    return <li data-slot="navbar-item" className={className} {...props} />;
}

function NavbarLink({
    className,
    render,
    current = false,
    iconOnly = false,
    ...props
}: ComponentProps<"a"> & {
    render?: ReactElement<Record<string, unknown>>;
    current?: boolean;
    iconOnly?: boolean;
}) {
    const merged = {
        "data-slot": "navbar-link",
        "aria-current": current ? ("page" as const) : undefined,
        className: cn(navbarItemClassName, iconOnly && navbarIconItemClassName, className),
        ...props,
    };

    // oxlint-disable-next-line jsx-a11y/anchor-has-content -- content arrives through props.
    return render ? cloneElement(render, merged) : <a {...merged} />;
}

function NavbarActions({ className, ...props }: ComponentProps<"div">) {
    return (
        <div
            data-slot="navbar-actions"
            className={cn(navbarActionsClassName, className)}
            {...props}
        />
    );
}

export { Navbar, NavbarActions, NavbarBrand, NavbarItem, NavbarLink, NavbarNav, NavbarRow };
