import {
    type PaginationLayout,
    paginationBorderedClassName,
    paginationClassName,
    paginationEllipsisClassName,
    paginationPageClassName,
    paginationPagesClassName,
    paginationSlotClassName,
    paginationStepClassName,
    paginationSummaryClassName,
    paginationSummaryNumberClassName,
} from "@registry/styles/pagination";
import {
    Pagination as PaginationPrimitive,
    PaginationEllipsis,
    PaginationItem,
    PaginationLink,
    PaginationList,
    PaginationNext,
    PaginationPrevious,
} from "@ui-sdk/react/pagination";
import { ArrowLeft, ArrowRight } from "@untitledui/icons";
import { type ComponentProps, useState } from "react";
import { cn } from "@/lib/utils";

type PaginationProps = Omit<
    ComponentProps<typeof PaginationPrimitive>,
    "className" | "children" | "onPageChange" | "pageCount"
> & {
    className?: string;
    pageCount: number;
    onPageChange?: (page: number) => void;
    layout?: PaginationLayout;
    rounded?: boolean;
    bordered?: boolean;
};

// UI SDK's pagination keeps the page and the range; Gantry lays out Previous, the pages and Next.
function Pagination({
    className,
    pageCount,
    page: pageProp,
    defaultPage = 1,
    onPageChange,
    layout = "default",
    rounded = false,
    bordered = true,
    ...props
}: PaginationProps) {
    const [inner, setInner] = useState(defaultPage);
    const page = pageProp ?? inner;
    const compact = layout === "compact";

    const summary = (
        <span className={cn(paginationSummaryClassName, !compact && "md:hidden")}>
            Page <span className={paginationSummaryNumberClassName}>{page}</span> of{" "}
            <span className={paginationSummaryNumberClassName}>{pageCount}</span>
        </span>
    );

    return (
        <PaginationPrimitive
            aria-label="Pagination"
            data-layout={layout}
            pageCount={pageCount}
            page={page}
            onPageChange={(next) => {
                setInner(next);
                onPageChange?.(next);
            }}
            className={cn(paginationClassName, bordered && paginationBorderedClassName, className)}
            {...props}
        >
            <PaginationList className="contents">
                {({ items }) => (
                    <>
                        <PaginationItem className={paginationSlotClassName}>
                            <PaginationPrevious
                                aria-label="Go to previous page"
                                className={paginationStepClassName("start")}
                            >
                                <ArrowLeft data-icon="inline-start" />
                                <span className={compact ? "sr-only" : "max-md:sr-only"}>
                                    Previous
                                </span>
                            </PaginationPrevious>
                        </PaginationItem>
                        {compact ? (
                            summary
                        ) : (
                            <>
                                <PaginationItem className={paginationPagesClassName}>
                                    <ul className="contents">
                                        {items.map((item) => (
                                            <li key={item}>
                                                {typeof item === "number" ? (
                                                    <PaginationLink
                                                        page={item}
                                                        aria-label={`Page ${item}`}
                                                        className={paginationPageClassName(rounded)}
                                                    />
                                                ) : (
                                                    <PaginationEllipsis
                                                        className={paginationEllipsisClassName}
                                                    />
                                                )}
                                            </li>
                                        ))}
                                    </ul>
                                </PaginationItem>
                                {summary}
                            </>
                        )}
                        <PaginationItem className={cn(paginationSlotClassName, "justify-end")}>
                            <PaginationNext
                                aria-label="Go to next page"
                                className={paginationStepClassName("end")}
                            >
                                <span className={compact ? "sr-only" : "max-md:sr-only"}>Next</span>
                                <ArrowRight data-icon="inline-end" />
                            </PaginationNext>
                        </PaginationItem>
                    </>
                )}
            </PaginationList>
        </PaginationPrimitive>
    );
}

export { Pagination };
