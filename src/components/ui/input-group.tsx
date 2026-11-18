import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "cn";
import type { ComponentProps, MouseEvent } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

const borderlessControlClasses =
    "rounded-none bg-transparent shadow-none ring-0 focus-visible:ring-0 disabled:bg-transparent aria-invalid:ring-0";

function InputGroup({
    className,
    size = "default",
    ...props
}: ComponentProps<"div"> & { size?: "default" | "md" | "lg" }) {
    return (
        <div
            data-slot="input-group"
            data-size={size}
            role="group"
            className={cn(
                "group/input-group relative flex w-full min-w-0 items-center rounded-lg bg-card shadow-xs ring-1 ring-input transition-shadow duration-feedback ease-feedback ring-inset has-disabled:bg-secondary has-[[data-slot=input-group-control]:focus-visible]:ring-2 has-[[data-slot=input-group-control]:focus-visible]:ring-ring has-[[data-slot][aria-invalid=true]]:ring-destructive/40 has-[[data-slot][aria-invalid=true]:focus-visible]:ring-destructive has-[>[data-align=block-end]]:flex-col has-[>[data-align=block-start]]:flex-col has-[>[data-align=inline-end]]:[&>input]:pe-2 has-[>[data-align=inline-start]]:[&>input]:ps-2",
                className,
            )}
            {...props}
        />
    );
}

const inputGroupAddonVariants = cva(
    "flex cursor-text items-center justify-center gap-2 text-sm text-muted-foreground select-none group-has-disabled/input-group:opacity-50 group-data-[size=lg]/input-group:text-base group-data-[size=md]/input-group:text-base [&>svg]:size-4 [&>svg]:stroke-[2.25px] [&>svg]:text-foreground/40 group-data-[size=lg]/input-group:[&>svg]:size-5 group-data-[size=lg]/input-group:[&>svg]:stroke-2 group-data-[size=md]/input-group:[&>svg]:size-5 group-data-[size=md]/input-group:[&>svg]:stroke-2",
    {
        variants: {
            align: {
                "inline-start": "order-first ps-3 has-[>button]:ps-1 has-[>kbd]:ps-1.5",
                "inline-end": "order-last pe-3 has-[>button]:pe-1 has-[>kbd]:pe-1.5",
                "block-start": "order-first w-full justify-start px-3 pt-2.5",
                "block-end": "order-last w-full justify-start px-2 pb-2",
            },
        },
        defaultVariants: {
            align: "inline-start",
        },
    },
);

function InputGroupAddon({
    className,
    align = "inline-start",
    ...props
}: ComponentProps<"div"> & VariantProps<typeof inputGroupAddonVariants>) {
    function handleFocusControl(event: MouseEvent<HTMLDivElement>) {
        if ((event.target as HTMLElement).closest("button")) return;

        event.currentTarget.parentElement
            ?.querySelector<HTMLElement>("[data-slot=input-group-control]")
            ?.focus();
    }

    return (
        <div
            role="group"
            data-slot="input-group-addon"
            data-align={align}
            className={cn(inputGroupAddonVariants({ align }), className)}
            onClick={handleFocusControl}
            {...props}
        />
    );
}

const inputGroupButtonVariants = cva("shadow-none", {
    variants: {
        size: {
            xs: "h-7 gap-1 rounded-md px-2 text-sm",
            default: "h-8 gap-1 rounded-md px-2.5 text-sm",
            "icon-xs": "size-7 rounded-md p-0",
            icon: "size-8 rounded-md p-0",
        },
    },
    defaultVariants: {
        size: "xs",
    },
});

function InputGroupButton({
    className,
    type = "button",
    variant = "ghost",
    size = "xs",
    ...props
}: Omit<ComponentProps<typeof Button>, "size" | "type"> &
    VariantProps<typeof inputGroupButtonVariants> & {
        type?: "button" | "submit" | "reset";
    }) {
    return (
        <Button
            type={type}
            data-size={size}
            variant={variant}
            className={cn(
                "[&_svg:not([class*='size-'])]:size-4",
                inputGroupButtonVariants({ size }),
                className,
            )}
            {...props}
        />
    );
}

function InputGroupText({ className, ...props }: ComponentProps<"span">) {
    return (
        <span
            data-slot="input-group-text"
            className={cn(
                "flex items-center gap-2 text-sm text-muted-foreground group-data-[size=lg]/input-group:text-base group-data-[size=md]/input-group:text-base [&_svg]:pointer-events-none",
                className,
            )}
            {...props}
        />
    );
}

function InputGroupInput({ className, ...props }: ComponentProps<typeof Input>) {
    return (
        <Input
            data-slot="input-group-control"
            className={cn(
                borderlessControlClasses,
                "flex-1 group-data-[size=lg]/input-group:h-11 group-data-[size=lg]/input-group:px-3.5 group-data-[size=lg]/input-group:text-base group-data-[size=md]/input-group:h-10 group-data-[size=md]/input-group:text-base",
                className,
            )}
            {...props}
        />
    );
}

function InputGroupTextarea({ className, ...props }: ComponentProps<typeof Textarea>) {
    return (
        <Textarea
            data-slot="input-group-control"
            className={cn(borderlessControlClasses, "flex-1 resize-none", className)}
            {...props}
        />
    );
}

export {
    InputGroup,
    InputGroupAddon,
    InputGroupButton,
    InputGroupText,
    InputGroupInput,
    InputGroupTextarea,
};
