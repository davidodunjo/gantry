import { Checkbox as CheckboxPrimitive } from "@base-ui/react/checkbox";
import { Check, Minus } from "@untitledui/icons";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "cn";

const checkboxVariants = cva(
    "group/checkbox peer relative grid shrink-0 cursor-pointer place-content-center bg-card text-primary-foreground ring-1 ring-input transition-[background-color,box-shadow] duration-feedback ease-feedback ring-inset after:absolute after:-inset-x-3 after:-inset-y-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring aria-invalid:ring-destructive/40 data-indeterminate:bg-primary data-indeterminate:ring-primary data-checked:bg-primary data-checked:ring-primary data-disabled:cursor-not-allowed data-disabled:bg-secondary data-disabled:opacity-50 data-disabled:data-indeterminate:bg-primary data-disabled:data-checked:bg-primary",
    {
        variants: {
            size: {
                default: "size-4 rounded-[4px] [&_svg]:size-3",
                md: "size-5 rounded-md [&_svg]:size-3.5",
            },
        },
        defaultVariants: {
            size: "default",
        },
    },
);

function Checkbox({
    className,
    size = "default",
    ...props
}: CheckboxPrimitive.Root.Props & VariantProps<typeof checkboxVariants>) {
    return (
        <CheckboxPrimitive.Root
            data-slot="checkbox"
            className={cn(checkboxVariants({ size, className }))}
            {...props}
        >
            <CheckboxPrimitive.Indicator
                data-slot="checkbox-indicator"
                className="grid place-content-center"
            >
                <Check className="stroke-[3.5] group-data-indeterminate/checkbox:hidden" />
                <Minus className="hidden stroke-[3.5] group-data-indeterminate/checkbox:block" />
            </CheckboxPrimitive.Indicator>
        </CheckboxPrimitive.Root>
    );
}

export { Checkbox, checkboxVariants };
