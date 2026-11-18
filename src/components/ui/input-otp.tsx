import { OTPField as OTPFieldPrimitive } from "@base-ui/react/otp-field";
import { Minus } from "@untitledui/icons";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "cn";
import { type ComponentProps, createContext, useContext } from "react";

type InputOTPSize = NonNullable<VariantProps<typeof inputOTPSlotVariants>["size"]>;

const InputOTPSizeContext = createContext<InputOTPSize>("default");

const inputOTPGapVariants = cva("flex items-center", {
    variants: {
        size: {
            default: "gap-1.5",
            md: "gap-2",
            lg: "gap-2",
            xl: "gap-2",
            "2xl": "gap-3",
            "3xl": "gap-3",
        },
    },
    defaultVariants: {
        size: "default",
    },
});

const inputOTPSlotVariants = cva(
    "aspect-square min-w-0 shrink rounded-lg bg-card p-0 text-center leading-none font-medium text-foreground caret-foreground shadow-xs ring-1 ring-input transition-[box-shadow,color] duration-feedback ease-feedback ring-inset group-aria-invalid/input-otp:text-destructive group-aria-invalid/input-otp:ring-destructive/40 placeholder:text-foreground/20 focus-visible:ring-2 focus-visible:ring-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring group-aria-invalid/input-otp:focus-visible:ring-destructive group-aria-invalid/input-otp:focus-visible:outline-destructive/40 focus-visible:placeholder:text-transparent disabled:cursor-not-allowed data-filled:ring-2 data-filled:ring-primary group-aria-invalid/input-otp:data-filled:ring-destructive",
    {
        variants: {
            size: {
                default: "w-9 text-sm",
                md: "w-10 text-base",
                lg: "w-11 text-base",
                xl: "w-16 rounded-xl text-5xl tracking-tight",
                "2xl": "w-20 rounded-xl text-5xl tracking-tight",
                "3xl": "w-24 rounded-xl text-6xl tracking-tight",
            },
        },
        defaultVariants: {
            size: "default",
        },
    },
);

const inputOTPSeparatorVariants = cva("flex shrink-0 items-center text-foreground/25", {
    variants: {
        size: {
            default: "[&_svg]:size-4",
            md: "[&_svg]:size-5",
            lg: "[&_svg]:size-5",
            xl: "[&_svg]:size-6",
            "2xl": "[&_svg]:size-8",
            "3xl": "[&_svg]:size-8",
        },
    },
    defaultVariants: {
        size: "default",
    },
});

function InputOTP({
    className,
    maxLength,
    size = "default",
    ...props
}: Omit<OTPFieldPrimitive.Root.Props, "length"> & {
    maxLength: number;
    size?: InputOTPSize;
}) {
    return (
        <InputOTPSizeContext.Provider value={size}>
            <OTPFieldPrimitive.Root
                data-slot="input-otp"
                data-size={size}
                length={maxLength}
                className={cn(
                    "group/input-otp max-w-full data-disabled:opacity-50",
                    inputOTPGapVariants({ size }),
                    className,
                )}
                {...props}
            />
        </InputOTPSizeContext.Provider>
    );
}

function InputOTPGroup({ className, ...props }: ComponentProps<"div">) {
    const size = useContext(InputOTPSizeContext);

    return (
        <div
            data-slot="input-otp-group"
            className={cn("min-w-0", inputOTPGapVariants({ size }), className)}
            {...props}
        />
    );
}

function InputOTPSlot({ className, placeholder = "0", ...props }: OTPFieldPrimitive.Input.Props) {
    const size = useContext(InputOTPSizeContext);

    return (
        <OTPFieldPrimitive.Input
            data-slot="input-otp-slot"
            placeholder={placeholder}
            className={cn(inputOTPSlotVariants({ size }), className)}
            {...props}
        />
    );
}

function InputOTPSeparator({ className, ...props }: ComponentProps<"div">) {
    const size = useContext(InputOTPSizeContext);

    return (
        <div
            data-slot="input-otp-separator"
            role="separator"
            className={cn(inputOTPSeparatorVariants({ size }), className)}
            {...props}
        >
            <Minus />
        </div>
    );
}

export { InputOTP, InputOTPGroup, InputOTPSlot, InputOTPSeparator, inputOTPSlotVariants };
