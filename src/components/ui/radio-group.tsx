import { Radio as RadioPrimitive } from "@base-ui/react/radio";
import { RadioGroup as RadioGroupPrimitive } from "@base-ui/react/radio-group";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "cn";

const radioGroupItemVariants = cva(
    "group/radio-group-item peer relative grid shrink-0 cursor-pointer place-content-center rounded-full bg-card ring-1 ring-input transition-[background-color,box-shadow] duration-feedback ease-feedback ring-inset after:absolute after:-inset-x-3 after:-inset-y-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring aria-invalid:ring-destructive/40 data-checked:bg-primary data-checked:ring-primary data-disabled:cursor-not-allowed data-disabled:opacity-50 data-disabled:data-unchecked:bg-secondary",
    {
        variants: {
            size: {
                default: "size-4",
                md: "size-5",
            },
        },
        defaultVariants: {
            size: "default",
        },
    },
);

function RadioGroup({ className, ...props }: RadioGroupPrimitive.Props) {
    return (
        <RadioGroupPrimitive
            data-slot="radio-group"
            className={cn("grid w-full gap-4", className)}
            {...props}
        />
    );
}

function RadioGroupItem({
    className,
    size = "default",
    ...props
}: RadioPrimitive.Root.Props & VariantProps<typeof radioGroupItemVariants>) {
    return (
        <RadioPrimitive.Root
            data-slot="radio-group-item"
            data-size={size}
            className={cn(radioGroupItemVariants({ size, className }))}
            {...props}
        >
            <RadioPrimitive.Indicator
                data-slot="radio-group-indicator"
                className="grid place-content-center"
                keepMounted
            >
                <span className="size-1.5 scale-75 rounded-full bg-primary-foreground opacity-0 transition-[opacity,scale] duration-feedback ease-feedback group-data-[size=md]/radio-group-item:size-2 group-data-checked/radio-group-item:scale-100 group-data-checked/radio-group-item:opacity-100" />
            </RadioPrimitive.Indicator>
        </RadioPrimitive.Root>
    );
}

export { RadioGroup, RadioGroupItem, radioGroupItemVariants };
