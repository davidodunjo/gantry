import { cn } from "cn";
import type { ComponentProps } from "react";

function Label({ className, ...props }: ComponentProps<"label">) {
    return (
        <label
            data-slot="label"
            className={cn(
                "flex cursor-default items-center gap-0.5 text-sm font-medium text-foreground/80 select-none group-data-[disabled=true]:pointer-events-none group-data-[disabled=true]:opacity-50 peer-disabled:cursor-not-allowed peer-disabled:opacity-50 peer-data-disabled:cursor-not-allowed peer-data-disabled:opacity-50 after:order-1 peer-required:after:text-muted-foreground peer-required:after:content-['*'] peer-aria-invalid:after:text-destructive! peer-data-required:after:text-muted-foreground peer-data-required:after:content-['*'] has-[+[aria-invalid=true]]:after:text-destructive! has-[+[aria-required=true]]:after:text-muted-foreground has-[+[aria-required=true]]:after:content-['*'] has-[+[required]]:after:text-muted-foreground has-[+[required]]:after:content-['*'] [&_button]:rounded-sm [&_button:hover_svg]:text-foreground/55 [&_svg]:size-4 [&_svg]:text-foreground/40 [&_svg]:transition-colors [&_svg]:duration-feedback [&_svg]:ease-feedback [&>button]:order-2",
                className,
            )}
            {...props}
        />
    );
}

export { Label };
