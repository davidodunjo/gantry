import { Toggle as TogglePrimitive } from "@base-ui/react/toggle";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "cn";

const toggleVariants = cva(
    "group/toggle relative inline-flex shrink-0 cursor-pointer items-center justify-center font-medium whitespace-nowrap text-foreground/80 transition-colors duration-100 ease-linear select-none focus-visible:z-10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring disabled:pointer-events-none disabled:opacity-50 data-pressed:text-foreground [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg]:text-foreground/40 [&_svg]:transition-colors [&_svg]:duration-100 [&_svg]:ease-linear hover:[&_svg]:text-foreground/55 data-pressed:[&_svg]:text-foreground/55 [&_svg:not([class*='size-'])]:size-5",
    {
        variants: {
            variant: {
                default: "rounded-lg hover:not-data-pressed:bg-accent data-pressed:bg-accent",
                outline:
                    "rounded-lg bg-card shadow-skeuomorphic ring-1 ring-input ring-inset hover:not-data-pressed:bg-[color-mix(in_srgb,var(--card),var(--foreground)_4%)] data-pressed:bg-[color-mix(in_srgb,var(--card),var(--foreground)_6%)]",
            },
            size: {
                default:
                    "h-9 gap-1.5 px-3.5 text-sm has-data-[icon=inline-end]:pe-3 has-data-[icon=inline-start]:ps-3",
                md: "h-10 gap-1.5 px-4 text-sm has-data-[icon=inline-end]:pe-3.5 has-data-[icon=inline-start]:ps-3.5",
                lg: "h-11 gap-2 px-4.5 text-base has-data-[icon=inline-end]:pe-4 has-data-[icon=inline-start]:ps-4",
                icon: "size-9",
                "icon-md": "size-10",
                "icon-lg": "size-11",
            },
        },
        defaultVariants: {
            variant: "default",
            size: "default",
        },
    },
);

function Toggle({
    className,
    variant = "default",
    size = "default",
    ...props
}: TogglePrimitive.Props & VariantProps<typeof toggleVariants>) {
    return (
        <TogglePrimitive
            data-slot="toggle"
            className={cn(toggleVariants({ variant, size, className }))}
            {...props}
        />
    );
}

export { Toggle, toggleVariants };
