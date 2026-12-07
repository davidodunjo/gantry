import { buttonVariants } from "@registry/styles/button";

export const paginationLayoutNames = ["default", "compact"] as const;

export type PaginationLayout = (typeof paginationLayoutNames)[number];

export const paginationClassName = "flex w-full items-center justify-between gap-3 pt-3";

export const paginationBorderedClassName = "border-t";

export const paginationPagesClassName = "hidden items-center justify-center gap-0.5 md:flex";

export const paginationSummaryClassName = "text-sm whitespace-pre text-muted-foreground";

export const paginationSummaryNumberClassName = "font-medium text-secondary-foreground";

export const paginationSlotClassName = "flex flex-1";

export function paginationStepClassName(side: "start" | "end") {
    return `${buttonVariants({ variant: "outline", size: "xs" })} ${side === "start" ? "justify-start" : "justify-end"} aria-disabled:cursor-not-allowed aria-disabled:opacity-50 data-disabled:cursor-not-allowed data-disabled:opacity-50`;
}

export function paginationPageClassName(rounded: boolean) {
    return `flex size-8 shrink-0 cursor-pointer items-center justify-center text-sm font-medium text-icon-hover outline-ring transition-colors duration-100 ease-linear hover:bg-accent hover:text-secondary-foreground focus-visible:z-10 focus-visible:bg-accent focus-visible:outline-2 focus-visible:outline-offset-2 aria-[current=page]:bg-accent aria-[current=page]:text-secondary-foreground ${rounded ? "rounded-full" : "rounded-lg"}`;
}

export const paginationEllipsisClassName =
    "flex size-8 shrink-0 items-center justify-center text-muted-foreground";

export type PaginationItemValue = number | "ellipsis-start" | "ellipsis-end";

export function getPaginationItems(page: number, pageCount: number, siblings = 1) {
    const visible = siblings * 2 + 5;

    if (pageCount <= visible) {
        return Array.from({ length: pageCount }, (_, index) => index + 1);
    }

    const left = Math.max(page - siblings, 2);
    const right = Math.min(page + siblings, pageCount - 1);
    const items: PaginationItemValue[] = [1];

    if (left > 2) {
        items.push(left === 3 ? 2 : "ellipsis-start");
    }

    for (let current = left; current <= right; current += 1) {
        items.push(current);
    }

    if (right < pageCount - 1) {
        items.push(right === pageCount - 2 ? pageCount - 1 : "ellipsis-end");
    }

    items.push(pageCount);

    return items;
}
