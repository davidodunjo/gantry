import {
    type PaginationLayout,
    getPaginationItems,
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
import { ArrowLeft, ArrowRight } from "@untitledui/icons";
import { type ComponentProps, useState } from "react";
import { cn } from "@/lib/utils";

type PaginationProps = Omit<ComponentProps<"nav">, "onChange"> & {
    page?: number;
    defaultPage?: number;
    pageCount: number;
    onPageChange?: (page: number) => void;
    siblings?: number;
    layout?: PaginationLayout;
    rounded?: boolean;
    bordered?: boolean;
};

// Base UI has no pagination, so this keeps the page itself and renders buttons. The UI SDK
// version has the same props and markup.
function Pagination({
    className,
    page: pageProp,
    defaultPage = 1,
    pageCount,
    onPageChange,
    siblings = 1,
    layout = "default",
    rounded = false,
    bordered = true,
    ...props
}: PaginationProps) {
    const [inner, setInner] = useState(defaultPage);
    const page = Math.min(Math.max(pageProp ?? inner, 1), pageCount);
    const compact = layout === "compact";

    function go(next: number) {
        const clamped = Math.min(Math.max(next, 1), pageCount);

        if (clamped === page) {
            return;
        }

        setInner(clamped);
        onPageChange?.(clamped);
    }

    const summary = (
        <span className={cn(paginationSummaryClassName, !compact && "md:hidden")}>
            Page <span className={paginationSummaryNumberClassName}>{page}</span> of{" "}
            <span className={paginationSummaryNumberClassName}>{pageCount}</span>
        </span>
    );

    return (
        <nav
            aria-label="Pagination"
            data-slot="pagination"
            data-layout={layout}
            className={cn(paginationClassName, bordered && paginationBorderedClassName, className)}
            {...props}
        >
            <div className={paginationSlotClassName}>
                <button
                    type="button"
                    data-slot="pagination-previous"
                    aria-label="Go to previous page"
                    aria-disabled={page === 1}
                    className={paginationStepClassName("start")}
                    onClick={() => go(page - 1)}
                >
                    <ArrowLeft data-icon="inline-start" />
                    <span className={compact ? "sr-only" : "max-md:sr-only"}>Previous</span>
                </button>
            </div>
            {compact ? (
                summary
            ) : (
                <>
                    <ul className={paginationPagesClassName}>
                        {getPaginationItems(page, pageCount, siblings).map((item) => (
                            <li key={item}>
                                {typeof item === "number" ? (
                                    <button
                                        type="button"
                                        data-slot="pagination-link"
                                        aria-label={`Page ${item}`}
                                        aria-current={item === page ? "page" : undefined}
                                        className={paginationPageClassName(rounded)}
                                        onClick={() => go(item)}
                                    >
                                        {item}
                                    </button>
                                ) : (
                                    <span
                                        data-slot="pagination-ellipsis"
                                        aria-hidden="true"
                                        className={paginationEllipsisClassName}
                                    >
                                        &#8230;
                                    </span>
                                )}
                            </li>
                        ))}
                    </ul>
                    {summary}
                </>
            )}
            <div className={cn(paginationSlotClassName, "justify-end")}>
                <button
                    type="button"
                    data-slot="pagination-next"
                    aria-label="Go to next page"
                    aria-disabled={page === pageCount}
                    className={paginationStepClassName("end")}
                    onClick={() => go(page + 1)}
                >
                    <span className={compact ? "sr-only" : "max-md:sr-only"}>Next</span>
                    <ArrowRight data-icon="inline-end" />
                </button>
            </div>
        </nav>
    );
}

export { Pagination };
