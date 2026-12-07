import { textareaClassName, type TextareaSize } from "@registry/styles/input";
import { Textarea as TextareaPrimitive } from "@ui-sdk/react/textarea";
import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";

type TextareaProps = Omit<ComponentProps<typeof TextareaPrimitive>, "className"> & {
    className?: string;
    size?: TextareaSize;
};

function Textarea({ className, size = "default", ...props }: TextareaProps) {
    return (
        <TextareaPrimitive
            data-size={size}
            className={cn(textareaClassName(size), className)}
            {...props}
        />
    );
}

export { Textarea };
