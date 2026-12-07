import { textareaClassName, type TextareaSize } from "@registry/styles/input";
import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";

type TextareaProps = ComponentProps<"textarea"> & { size?: TextareaSize };

function Textarea({ className, size = "default", ...props }: TextareaProps) {
    return (
        <textarea
            data-slot="textarea"
            data-size={size}
            className={cn(textareaClassName(size), className)}
            {...props}
        />
    );
}

export { Textarea };
