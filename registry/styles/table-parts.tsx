import { ArrowDown, ChevronSelectorVertical } from "@untitledui/icons";
import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";
import {
    type TableSize,
    tableBodyClassName,
    tableCaptionClassName,
    tableCardClassName,
    tableCellClassName,
    tableClassName,
    tableContainerClassName,
    tableFooterClassName,
    tableHeaderClassName,
    tableHeadClassName,
    tableRowClassName,
    tableSortButtonClassName,
} from "./table";

// Table has no behaviour to swap, so the UI SDK and Base UI versions are the same markup.
function Table({
    className,
    size = "default",
    ...props
}: ComponentProps<"table"> & { size?: TableSize }) {
    return (
        <div data-slot="table-container" className={tableContainerClassName}>
            <table
                data-slot="table"
                data-size={size}
                className={cn(tableClassName, className)}
                {...props}
            />
        </div>
    );
}

// The bordered, shadowed card that holds a table; give it a header, the table and a footer.
function TableCard({ className, ...props }: ComponentProps<"div">) {
    return <div data-slot="table-card" className={cn(tableCardClassName, className)} {...props} />;
}

function TableHeader({ className, ...props }: ComponentProps<"thead">) {
    return (
        <thead
            data-slot="table-header"
            className={cn(tableHeaderClassName, className)}
            {...props}
        />
    );
}

function TableBody({ className, ...props }: ComponentProps<"tbody">) {
    return (
        <tbody data-slot="table-body" className={cn(tableBodyClassName, className)} {...props} />
    );
}

function TableFooter({ className, ...props }: ComponentProps<"tfoot">) {
    return (
        <tfoot
            data-slot="table-footer"
            className={cn(tableFooterClassName, className)}
            {...props}
        />
    );
}

function TableRow({ className, ...props }: ComponentProps<"tr">) {
    return <tr data-slot="table-row" className={cn(tableRowClassName, className)} {...props} />;
}

function TableHead({ className, ...props }: ComponentProps<"th">) {
    return <th data-slot="table-head" className={cn(tableHeadClassName, className)} {...props} />;
}

function TableCell({ className, ...props }: ComponentProps<"td">) {
    return <td data-slot="table-cell" className={cn(tableCellClassName, className)} {...props} />;
}

function TableCaption({ className, ...props }: ComponentProps<"caption">) {
    return (
        <caption
            data-slot="table-caption"
            className={cn(tableCaptionClassName, className)}
            {...props}
        />
    );
}

type TableSortButtonProps = ComponentProps<"button"> & {
    direction?: "ascending" | "descending" | null;
};

// A sortable column label: put it inside a TableHead and set `aria-sort` on that head.
function TableSortButton({
    className,
    direction = null,
    children,
    ...props
}: TableSortButtonProps) {
    return (
        <button
            type="button"
            data-slot="table-sort-button"
            className={cn(tableSortButtonClassName, className)}
            {...props}
        >
            {children}
            {direction ? (
                <ArrowDown className={direction === "ascending" ? "rotate-180" : undefined} />
            ) : (
                <ChevronSelectorVertical />
            )}
        </button>
    );
}

export {
    Table,
    TableBody,
    TableCaption,
    TableCard,
    TableCell,
    TableFooter,
    TableHead,
    TableHeader,
    TableRow,
    TableSortButton,
};
