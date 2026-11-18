import { ChevronDown } from "@untitledui/icons";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "cn";
import type { ComponentProps } from "react";

const nativeSelectVariants = cva(
    "w-full min-w-0 cursor-pointer appearance-none rounded-lg bg-card font-medium text-foreground shadow-xs ring-1 ring-input transition-shadow duration-feedback ease-feedback outline-none select-none ring-inset focus-visible:ring-2 focus-visible:ring-ring disabled:cursor-not-allowed disabled:bg-secondary disabled:text-muted-foreground aria-invalid:ring-destructive/40 aria-invalid:focus-visible:ring-destructive",
    {
        variants: {
            size: {
                default: "h-9 ps-3 pe-8 text-sm",
                md: "h-10 ps-3 pe-9 text-base",
                lg: "h-11 ps-3.5 pe-10 text-base",
            },
        },
        defaultVariants: {
            size: "default",
        },
    },
);

function NativeSelect({
    className,
    size = "default",
    ...props
}: Omit<ComponentProps<"select">, "size"> & VariantProps<typeof nativeSelectVariants>) {
    return (
        <div
            data-slot="native-select-wrapper"
            data-size={size}
            className={cn("group/native-select relative w-fit", className)}
        >
            <select
                data-slot="native-select"
                data-size={size}
                className={nativeSelectVariants({ size })}
                {...props}
            />
            <ChevronDown
                data-slot="native-select-icon"
                aria-hidden="true"
                className="pointer-events-none absolute end-2.5 top-1/2 size-4 -translate-y-1/2 stroke-[2.25px] text-foreground/40 select-none group-data-[size=lg]/native-select:end-3.5 group-data-[size=lg]/native-select:size-5 group-data-[size=lg]/native-select:stroke-2 group-data-[size=md]/native-select:end-3"
            />
        </div>
    );
}

function NativeSelectOption({ className, ...props }: ComponentProps<"option">) {
    return (
        <option
            data-slot="native-select-option"
            className={cn("bg-[Canvas] text-[CanvasText]", className)}
            {...props}
        />
    );
}

function NativeSelectOptGroup({ className, ...props }: ComponentProps<"optgroup">) {
    return (
        <optgroup
            data-slot="native-select-optgroup"
            className={cn("bg-[Canvas] text-[CanvasText]", className)}
            {...props}
        />
    );
}

export { NativeSelect, NativeSelectOptGroup, NativeSelectOption, nativeSelectVariants };
