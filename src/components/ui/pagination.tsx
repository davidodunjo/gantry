import { ArrowLeft, ArrowRight } from "@untitledui/icons";
import { cn } from "cn";
import { LayoutGroup, motion } from "motion/react";
import { type ComponentProps, useId } from "react";
import { Button } from "@/components/ui/button";

const currentTransition = { type: "spring", bounce: 0.15, duration: 0.35 } as const;

function Pagination({ className, children, ...props }: ComponentProps<"nav">) {
    const layoutId = useId();

    return (
        <nav
            aria-label="pagination"
            data-slot="pagination"
            className={cn("mx-auto flex w-full justify-center", className)}
            {...props}
        >
            <LayoutGroup id={layoutId}>{children}</LayoutGroup>
        </nav>
    );
}

function PaginationContent({ className, ...props }: ComponentProps<"ul">) {
    return (
        <ul
            data-slot="pagination-content"
            className={cn(
                "flex w-full items-center justify-center gap-0.5 [&>li:has(>[data-slot=pagination-next])]:flex [&>li:has(>[data-slot=pagination-next])]:flex-1 [&>li:has(>[data-slot=pagination-next])]:justify-end [&>li:has(>[data-slot=pagination-previous])]:flex-1",
                className,
            )}
            {...props}
        />
    );
}

function PaginationItem({ ...props }: ComponentProps<"li">) {
    return <li data-slot="pagination-item" {...props} />;
}

type PaginationLinkProps = {
    isActive?: boolean;
    shape?: "square" | "round";
} & Pick<ComponentProps<typeof Button>, "size"> &
    ComponentProps<"a">;

function PaginationLink({
    className,
    isActive,
    shape = "square",
    size = "icon",
    children,
    ...props
}: PaginationLinkProps) {
    return (
        <Button
            variant="ghost"
            size={size}
            className={cn(
                "isolate font-medium text-muted-foreground hover:text-foreground/80 data-active:text-foreground/80 data-active:hover:bg-transparent [&_svg]:text-current hover:[&_svg]:text-current",
                shape === "round" && "rounded-full",
                className,
            )}
            nativeButton={false}
            render={
                <a
                    aria-current={isActive ? "page" : undefined}
                    data-slot="pagination-link"
                    data-active={isActive || undefined}
                    {...props}
                />
            }
        >
            {isActive && (
                <motion.span
                    aria-hidden="true"
                    layoutId="pagination-current"
                    transition={currentTransition}
                    className="absolute inset-0 -z-10 rounded-[inherit] bg-accent"
                />
            )}
            {children}
        </Button>
    );
}

function PaginationPrevious({
    className,
    text = "Previous",
    ...props
}: ComponentProps<typeof PaginationLink> & { text?: string }) {
    return (
        <PaginationLink
            aria-label="Go to previous page"
            size="default"
            data-slot="pagination-previous"
            className={cn("text-foreground/70", className)}
            {...props}
        >
            <ArrowLeft data-icon="inline-start" className="rtl:rotate-180" />
            <span className="hidden sm:block">{text}</span>
        </PaginationLink>
    );
}

function PaginationNext({
    className,
    text = "Next",
    ...props
}: ComponentProps<typeof PaginationLink> & { text?: string }) {
    return (
        <PaginationLink
            aria-label="Go to next page"
            size="default"
            data-slot="pagination-next"
            className={cn("text-foreground/70", className)}
            {...props}
        >
            <span className="hidden sm:block">{text}</span>
            <ArrowRight data-icon="inline-end" className="rtl:rotate-180" />
        </PaginationLink>
    );
}

function PaginationEllipsis({ className, ...props }: ComponentProps<"span">) {
    return (
        <span
            aria-hidden
            data-slot="pagination-ellipsis"
            className={cn(
                "flex size-9 items-center justify-center text-sm text-muted-foreground",
                className,
            )}
            {...props}
        >
            …<span className="sr-only">More pages</span>
        </span>
    );
}

export {
    Pagination,
    PaginationContent,
    PaginationEllipsis,
    PaginationItem,
    PaginationLink,
    PaginationNext,
    PaginationPrevious,
};
