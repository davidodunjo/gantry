import { mergeProps } from "@base-ui/react/merge-props";
import { useRender } from "@base-ui/react/use-render";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "cn";

const badgeVariants = cva(
    "group/badge inline-flex w-fit shrink-0 items-center justify-center overflow-hidden font-medium whitespace-nowrap ring-1 transition-[background-color,color,text-decoration-color] duration-100 ease-linear ring-inset focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring aria-invalid:ring-destructive/40 [&>svg]:pointer-events-none [&>svg]:size-3 [&>svg]:shrink-0 [&>svg]:stroke-[2.25px]",
    {
        variants: {
            variant: {
                default:
                    "bg-primary text-primary-foreground ring-transparent [a]:hover:bg-primary/90",
                secondary:
                    "bg-secondary text-foreground/80 ring-border [a]:hover:bg-[color-mix(in_srgb,var(--secondary),var(--foreground)_6%)]",
                outline:
                    "bg-card text-foreground/80 shadow-xs ring-input [a]:hover:bg-[color-mix(in_srgb,var(--card),var(--foreground)_4%)]",
                destructive:
                    "bg-destructive/10 text-destructive ring-destructive/20 dark:bg-destructive/20 [a]:hover:bg-destructive/20",
                ghost: "text-foreground/70 ring-transparent hover:bg-accent",
                link: "text-foreground/70 underline decoration-transparent underline-offset-4 ring-transparent hover:decoration-foreground/40",
            },
            size: {
                default:
                    "h-[22px] gap-1 px-2 text-xs has-data-[icon=inline-end]:pe-1.5 has-data-[icon=inline-start]:ps-1.5",
                md: "h-6 gap-1.5 px-2.5 text-sm has-data-[icon=inline-end]:pe-2 has-data-[icon=inline-start]:ps-2",
                lg: "h-7 gap-1.5 px-3 text-sm has-data-[icon=inline-end]:pe-2.5 has-data-[icon=inline-start]:ps-2.5",
            },
            shape: {
                pill: "rounded-full",
                square: "rounded-md",
            },
        },
        compoundVariants: [
            { shape: "square", size: "default", className: "px-1.5" },
            { shape: "square", size: "md", className: "px-2" },
            { shape: "square", size: "lg", className: "rounded-lg px-2.5" },
        ],
        defaultVariants: {
            variant: "default",
            size: "default",
            shape: "pill",
        },
    },
);

function Badge({
    className,
    variant = "default",
    size = "default",
    shape = "pill",
    render,
    ...props
}: useRender.ComponentProps<"span"> & VariantProps<typeof badgeVariants>) {
    return useRender({
        defaultTagName: "span",
        props: mergeProps<"span">(
            { className: cn(badgeVariants({ variant, size, shape }), className) },
            props,
        ),
        render,
        state: { slot: "badge", variant, size, shape },
    });
}

export { Badge, badgeVariants };
