import { mergeProps } from "@base-ui/react/merge-props";
import { useRender } from "@base-ui/react/use-render";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "cn";
import { Children, createContext, isValidElement, useContext } from "react";

const dotClassName =
    "size-2 shrink-0 rounded-full bg-foreground/55 outline-3 -outline-offset-1 outline-secondary";

const badgeGroupVariants = cva(
    "group/badge-group inline-flex w-fit items-center py-1 font-medium whitespace-nowrap ring-1 transition-[background-color] duration-100 ease-linear ring-inset focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring [&>[data-icon=inline-end]]:ms-1 [&>svg]:pointer-events-none [&>svg]:size-4 [&>svg]:shrink-0",
    {
        variants: {
            variant: {
                default:
                    "rounded-full bg-secondary text-foreground/80 ring-border [a]:hover:bg-[color-mix(in_srgb,var(--secondary),var(--foreground)_6%)] [&>svg]:text-muted-foreground",
                outline:
                    "rounded-[10px] bg-card text-foreground/80 shadow-xs ring-input [a]:hover:bg-[color-mix(in_srgb,var(--card),var(--foreground)_4%)] [&>svg]:text-muted-foreground",
                destructive:
                    "rounded-full bg-destructive/10 text-destructive ring-destructive/20 dark:bg-destructive/20 [a]:hover:bg-destructive/20",
            },
            size: {
                default: "text-xs",
                md: "text-sm",
            },
            align: {
                leading: "ps-1 pe-2",
                trailing: "pe-1",
            },
        },
        compoundVariants: [
            { align: "trailing", variant: ["default", "destructive"], className: "ps-3" },
            { align: "trailing", variant: "outline", size: "default", className: "ps-2.5" },
            { align: "trailing", variant: "outline", size: "md", className: "ps-3" },
        ],
        defaultVariants: {
            variant: "default",
            size: "default",
            align: "leading",
        },
    },
);

const badgeGroupAddonVariants = cva(
    "inline-flex items-center py-0.5 ring-1 ring-inset [&>svg]:size-3 [&>svg]:shrink-0 [&>svg]:stroke-[3px]",
    {
        variants: {
            variant: {
                default: "rounded-full bg-card text-current ring-border",
                outline: "rounded-md bg-card shadow-xs ring-input [&>svg]:text-muted-foreground",
                destructive: "rounded-full bg-card text-current ring-destructive/20",
            },
            size: {
                default: "[&>[data-icon=inline-end]]:ms-0.5",
                md: "[&>[data-icon=inline-end]]:ms-1",
            },
            align: {
                leading: "me-2",
                trailing: "ms-2",
            },
        },
        compoundVariants: [
            {
                align: "leading",
                variant: ["default", "destructive"],
                size: "default",
                className: "px-2",
            },
            {
                align: "leading",
                variant: ["default", "destructive"],
                size: "md",
                className: "px-2.5",
            },
            { align: "leading", variant: "outline", size: "default", className: "gap-1 px-1.5" },
            { align: "leading", variant: "outline", size: "md", className: "gap-1.5 px-2" },
            { align: "trailing", size: "default", className: "ps-2 pe-1.5" },
            {
                align: "trailing",
                variant: ["default", "destructive"],
                size: "md",
                className: "ps-2.5 pe-2",
            },
            { align: "trailing", variant: "outline", size: "md", className: "ps-2 pe-1.5" },
        ],
        defaultVariants: {
            variant: "default",
            size: "default",
            align: "leading",
        },
    },
);

const BadgeGroupContext = createContext<VariantProps<typeof badgeGroupVariants>>({});

function BadgeGroup({
    className,
    variant = "default",
    size = "default",
    render,
    children,
    ...props
}: useRender.ComponentProps<"span"> & Omit<VariantProps<typeof badgeGroupVariants>, "align">) {
    const childNodes = Children.toArray(children);
    const lastChild = childNodes.at(-1);
    const isAddonLast =
        childNodes.length > 1 && isValidElement(lastChild) && lastChild.type === BadgeGroupAddon;
    const align = isAddonLast ? "trailing" : "leading";
    const badgeGroup = useRender({
        defaultTagName: "span",
        props: mergeProps<"span">(
            {
                className: cn(badgeGroupVariants({ variant, size, align }), className),
                children: (
                    <>
                        {variant === "outline" && isAddonLast && (
                            <span className={cn(dotClassName, size === "md" ? "me-2" : "me-1.5")} />
                        )}
                        {children}
                    </>
                ),
            },
            props,
        ),
        render,
        state: { slot: "badge-group", variant, size, align },
    });

    return <BadgeGroupContext value={{ variant, size, align }}>{badgeGroup}</BadgeGroupContext>;
}

function BadgeGroupAddon({
    className,
    render,
    children,
    ...props
}: useRender.ComponentProps<"span">) {
    const { variant, size, align } = useContext(BadgeGroupContext);

    return useRender({
        defaultTagName: "span",
        props: mergeProps<"span">(
            {
                className: cn(badgeGroupAddonVariants({ variant, size, align }), className),
                children: (
                    <>
                        {variant === "outline" && align === "leading" && (
                            <span className={dotClassName} />
                        )}
                        {children}
                    </>
                ),
            },
            props,
        ),
        render,
        state: { slot: "badge-group-addon" },
    });
}

export { BadgeGroup, BadgeGroupAddon, badgeGroupVariants };
