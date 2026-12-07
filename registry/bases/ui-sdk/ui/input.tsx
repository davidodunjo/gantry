import { type InputSize, inputClassName } from "@registry/styles/input";
import { Input as InputPrimitive } from "@ui-sdk/react/input";
import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";

type InputProps = Omit<ComponentProps<typeof InputPrimitive>, "className" | "size"> & {
    className?: string;
    size?: InputSize;
};

function Input({ className, size = "default", ...props }: InputProps) {
    return (
        <InputPrimitive
            data-size={size}
            className={cn(inputClassName(size), className)}
            {...props}
        />
    );
}

export { Input };
