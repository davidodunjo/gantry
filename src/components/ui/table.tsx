import { cn } from "cn";
import type { ComponentProps } from "react";

function Table({
    className,
    size = "default",
    ...props
}: ComponentProps<"table"> & { size?: "default" | "md" }) {
    return (
        <div
            data-slot="table-container"
            data-size={size}
            className="group/table relative w-full overflow-x-auto rounded-xl bg-card shadow-xs ring-1 ring-border ring-inset"
        >
            <table
                data-slot="table"
                className={cn("w-full caption-bottom text-sm", className)}
                {...props}
            />
        </div>
    );
}

function TableHeader({ className, ...props }: ComponentProps<"thead">) {
    return (
        <thead
            data-slot="table-header"
            className={cn("bg-secondary [&_tr]:border-b [&_tr]:hover:bg-transparent", className)}
            {...props}
        />
    );
}

function TableBody({ className, ...props }: ComponentProps<"tbody">) {
    return (
        <tbody
            data-slot="table-body"
            className={cn("[&_tr:last-child]:border-0", className)}
            {...props}
        />
    );
}

function TableFooter({ className, ...props }: ComponentProps<"tfoot">) {
    return (
        <tfoot
            data-slot="table-footer"
            className={cn(
                "border-t bg-secondary font-medium text-foreground/80 [&>tr]:last:border-b-0",
                className,
            )}
            {...props}
        />
    );
}

function TableRow({ className, ...props }: ComponentProps<"tr">) {
    return (
        <tr
            data-slot="table-row"
            className={cn(
                "border-b transition-colors duration-100 ease-linear hover:bg-[color-mix(in_srgb,var(--card),var(--foreground)_2.5%)] has-aria-expanded:bg-secondary data-selected:bg-secondary",
                className,
            )}
            {...props}
        />
    );
}

function TableHead({ className, ...props }: ComponentProps<"th">) {
    return (
        <th
            data-slot="table-head"
            className={cn(
                "h-9 px-5 text-start align-middle text-xs font-medium whitespace-nowrap text-muted-foreground group-data-[size=md]/table:h-11 group-data-[size=md]/table:px-6 [&:has([data-slot=checkbox])]:w-0 [&:has([data-slot=checkbox])]:pe-0",
                className,
            )}
            {...props}
        />
    );
}

function TableCell({ className, ...props }: ComponentProps<"td">) {
    return (
        <td
            data-slot="table-cell"
            className={cn(
                "px-5 py-3 align-middle whitespace-nowrap text-muted-foreground group-data-[size=md]/table:px-6 group-data-[size=md]/table:py-4 [&:has([data-slot=checkbox])]:w-0 [&:has([data-slot=checkbox])]:pe-0",
                className,
            )}
            {...props}
        />
    );
}

function TableCaption({ className, ...props }: ComponentProps<"caption">) {
    return (
        <caption
            data-slot="table-caption"
            className={cn("mt-4 text-sm text-muted-foreground", className)}
            {...props}
        />
    );
}

export { Table, TableHeader, TableBody, TableFooter, TableHead, TableRow, TableCell, TableCaption };
