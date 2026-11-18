import { Input as InputPrimitive } from "@base-ui/react/input";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "cn";

const inputVariants = cva(
    "w-full min-w-0 rounded-lg bg-card text-foreground shadow-xs ring-1 ring-input transition-shadow duration-feedback ease-feedback outline-none ring-inset file:inline-flex file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-foreground placeholder:text-muted-foreground focus-visible:ring-2 focus-visible:ring-ring disabled:pointer-events-none disabled:cursor-not-allowed disabled:bg-secondary disabled:text-muted-foreground aria-invalid:ring-destructive/40 aria-invalid:focus-visible:ring-destructive",
    {
        variants: {
            size: {
                default: "h-9 px-3 text-sm",
                md: "h-10 px-3 text-base",
                lg: "h-11 px-3.5 text-base",
            },
        },
        defaultVariants: {
            size: "default",
        },
    },
);

function Input({
    className,
    size = "default",
    ...props
}: Omit<InputPrimitive.Props, "size"> & VariantProps<typeof inputVariants>) {
    return (
        <InputPrimitive
            data-slot="input"
            className={cn(inputVariants({ size, className }))}
            {...props}
        />
    );
}

export { Input, inputVariants };
