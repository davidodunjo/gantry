import { ChevronRight, DotsHorizontal } from "@untitledui/icons";
import { type ComponentProps, type ReactElement, cloneElement } from "react";
import { cn } from "@/lib/utils";
import {
    breadcrumbClassName,
    breadcrumbEllipsisClassName,
    breadcrumbItemClassName,
    breadcrumbLinkClassName,
    breadcrumbListClassName,
    breadcrumbPageClassName,
    breadcrumbSeparatorClassName,
} from "./breadcrumb";

// Breadcrumb has no behaviour to swap, so the UI SDK and Base UI versions are the same markup.
function Breadcrumb({ className, ...props }: ComponentProps<"nav">) {
    return (
        <nav
            aria-label="breadcrumb"
            data-slot="breadcrumb"
            className={cn(breadcrumbClassName, className)}
            {...props}
        />
    );
}

function BreadcrumbList({ className, ...props }: ComponentProps<"ol">) {
    return (
        <ol
            data-slot="breadcrumb-list"
            className={cn(breadcrumbListClassName, className)}
            {...props}
        />
    );
}

function BreadcrumbItem({ className, ...props }: ComponentProps<"li">) {
    return (
        <li
            data-slot="breadcrumb-item"
            className={cn(breadcrumbItemClassName, className)}
            {...props}
        />
    );
}

// Pass your router's link as `render`, as in `render={<Link to="/docs" />}`.
function BreadcrumbLink({
    className,
    render,
    ...props
}: ComponentProps<"a"> & { render?: ReactElement<Record<string, unknown>> }) {
    const merged = {
        "data-slot": "breadcrumb-link",
        className: cn(breadcrumbLinkClassName, className),
        ...props,
    };

    // oxlint-disable-next-line jsx-a11y/anchor-has-content -- content arrives through props.
    return render ? cloneElement(render, merged) : <a {...merged} />;
}

function BreadcrumbPage({ className, ...props }: ComponentProps<"span">) {
    return (
        <span
            data-slot="breadcrumb-page"
            role="link"
            aria-disabled="true"
            aria-current="page"
            className={cn(breadcrumbPageClassName, className)}
            {...props}
        />
    );
}

function BreadcrumbSeparator({ children, className, ...props }: ComponentProps<"li">) {
    return (
        <li
            data-slot="breadcrumb-separator"
            role="presentation"
            aria-hidden="true"
            className={cn(breadcrumbSeparatorClassName, className)}
            {...props}
        >
            {children ?? <ChevronRight />}
        </li>
    );
}

function BreadcrumbEllipsis({ className, ...props }: ComponentProps<"span">) {
    return (
        <span
            data-slot="breadcrumb-ellipsis"
            role="presentation"
            aria-hidden="true"
            className={cn(breadcrumbEllipsisClassName, className)}
            {...props}
        >
            <DotsHorizontal />
            <span className="sr-only">More</span>
        </span>
    );
}

export {
    Breadcrumb,
    BreadcrumbEllipsis,
    BreadcrumbItem,
    BreadcrumbLink,
    BreadcrumbList,
    BreadcrumbPage,
    BreadcrumbSeparator,
};
