import { Button } from "@registry/bases/ui-sdk/ui/button";
import { Input } from "@registry/bases/ui-sdk/ui/input";
import { Textarea } from "@registry/bases/ui-sdk/ui/textarea";
import {
    inputGroupButtonClassNames,
    inputGroupControlClassName,
    inputGroupTextareaClassName,
} from "@registry/styles/input-group";
import {
    InputGroup,
    InputGroupAddon,
    InputGroupText,
    useInputGroupSize,
} from "@registry/styles/input-group-parts";
import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";

type InputGroupButtonProps = Omit<ComponentProps<typeof Button>, "size" | "type"> & {
    size?: keyof typeof inputGroupButtonClassNames;
    type?: "button" | "submit" | "reset";
};

// A quiet 24px action inside the field.
function InputGroupButton({
    className,
    type = "button",
    variant = "ghost",
    size = "xs",
    ...props
}: InputGroupButtonProps) {
    return (
        <Button
            type={type}
            variant={variant}
            size={size}
            className={cn("shadow-none", inputGroupButtonClassNames[size], className)}
            {...props}
        />
    );
}

function InputGroupInput({ className, ...props }: Omit<ComponentProps<typeof Input>, "size">) {
    const size = useInputGroupSize();

    return (
        <Input
            data-slot="input-group-control"
            size={size}
            className={cn(inputGroupControlClassName(size), className)}
            {...props}
        />
    );
}

function InputGroupTextarea({
    className,
    ...props
}: Omit<ComponentProps<typeof Textarea>, "size">) {
    const size = useInputGroupSize();

    return (
        <Textarea
            data-slot="input-group-control"
            size={size === "default" ? "default" : "md"}
            className={cn(inputGroupControlClassName(size), inputGroupTextareaClassName, className)}
            {...props}
        />
    );
}

export {
    InputGroup,
    InputGroupAddon,
    InputGroupButton,
    InputGroupInput,
    InputGroupText,
    InputGroupTextarea,
};
