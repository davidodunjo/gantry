import { Button as ButtonPrimitive } from "@base-ui/react/button";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "cn";

const solidButtonHighlight =
    "shadow-skeuomorphic before:pointer-events-none before:absolute before:inset-px before:rounded-[7px] before:border before:border-white/12 before:mask-b-from-0%";

const buttonVariants = cva(
    "group/button relative inline-flex shrink-0 items-center justify-center rounded-lg font-medium whitespace-nowrap transition-[background-color,color,box-shadow,transform,opacity,text-decoration-color] duration-100 ease-linear select-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring active:not-aria-[haspopup]:scale-[0.98] disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50 aria-invalid:ring-2 aria-invalid:ring-destructive/40 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg]:transition-colors [&_svg]:duration-100 [&_svg]:ease-linear [&_svg:not([class*='size-'])]:size-5",
    {
        variants: {
            variant: {
                default: `bg-primary text-primary-foreground hover:bg-primary/90 [&_svg]:text-primary-foreground/60 hover:[&_svg]:text-primary-foreground/70 ${solidButtonHighlight}`,
                outline:
                    "bg-card text-foreground/80 shadow-skeuomorphic ring-1 ring-input ring-inset hover:bg-[color-mix(in_srgb,var(--card),var(--foreground)_4%)] hover:text-foreground aria-expanded:bg-[color-mix(in_srgb,var(--card),var(--foreground)_4%)] [&_svg]:text-foreground/40 hover:[&_svg]:text-foreground/55",
                secondary:
                    "bg-secondary text-foreground/80 hover:bg-[color-mix(in_srgb,var(--secondary),var(--foreground)_6%)] hover:text-foreground aria-expanded:bg-[color-mix(in_srgb,var(--secondary),var(--foreground)_6%)] [&_svg]:text-foreground/40 hover:[&_svg]:text-foreground/55",
                ghost: "text-foreground/70 hover:bg-accent hover:text-foreground/85 aria-expanded:bg-accent aria-expanded:text-foreground/85 [&_svg]:text-foreground/40 hover:[&_svg]:text-foreground/55",
                destructive: `bg-destructive text-white hover:bg-destructive/90 focus-visible:outline-destructive dark:bg-destructive/60 dark:hover:bg-destructive/50 [&_svg]:text-white/60 hover:[&_svg]:text-white/70 ${solidButtonHighlight}`,
                link: "rounded text-foreground/70 underline decoration-transparent underline-offset-4 hover:text-foreground/85 hover:decoration-foreground/40 [&_svg]:text-foreground/40 hover:[&_svg]:text-foreground/55",
            },
            size: {
                xs: "h-8 gap-1 px-3 text-sm has-data-[icon=inline-end]:pe-2.5 has-data-[icon=inline-start]:ps-2.5 [&_svg:not([class*='size-'])]:size-4 [&_svg:not([class*='size-'])]:stroke-[2.25px]",
                default:
                    "h-9 gap-1 px-3.5 text-sm has-data-[icon=inline-end]:pe-3 has-data-[icon=inline-start]:ps-3",
                md: "h-10 gap-1 px-4 text-sm has-data-[icon=inline-end]:pe-3.5 has-data-[icon=inline-start]:ps-3.5",
                lg: "h-11 gap-1.5 px-4.5 text-base has-data-[icon=inline-end]:pe-4 has-data-[icon=inline-start]:ps-4",
                xl: "h-12 gap-1.5 px-5 text-base has-data-[icon=inline-end]:pe-4.5 has-data-[icon=inline-start]:ps-4.5",
                "icon-xs": "size-8 [&_svg:not([class*='size-'])]:size-4",
                icon: "size-9",
                "icon-md": "size-10",
                "icon-lg": "size-11",
                "icon-xl": "size-12",
            },
        },
        compoundVariants: [{ variant: "link", className: "h-auto p-0" }],
        defaultVariants: {
            variant: "default",
            size: "default",
        },
    },
);

function Button({
    className,
    variant = "default",
    size = "default",
    ...props
}: ButtonPrimitive.Props & VariantProps<typeof buttonVariants>) {
    return (
        <ButtonPrimitive
            data-slot="button"
            className={cn(buttonVariants({ variant, size, className }))}
            {...props}
        />
    );
}

export { Button, buttonVariants };
