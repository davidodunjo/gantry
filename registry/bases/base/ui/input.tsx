import { Input as InputPrimitive } from "@base-ui/react/input";
import { type InputSize, inputClassName } from "@registry/styles/input";
import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";

type InputProps = Omit<ComponentProps<"input">, "size"> & { size?: InputSize };

function Input({ className, size = "default", type, ...props }: InputProps) {
    return (
        <InputPrimitive
            type={type}
            data-slot="input"
            data-size={size}
            className={cn(inputClassName(size), className)}
            {...props}
        />
    );
}

export { Input };
