import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "cn";
import { type HTMLMotionProps, motion, useReducedMotion } from "motion/react";
import type { ComponentProps, ReactNode } from "react";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { transitions } from "@/design/motion";

function FieldSet({ className, ...props }: ComponentProps<"fieldset">) {
    return (
        <fieldset
            data-slot="field-set"
            className={cn(
                "flex min-w-0 flex-col gap-4 has-[>[data-slot=checkbox-group]]:gap-3 has-[>[data-slot=radio-group]]:gap-3",
                className,
            )}
            {...props}
        />
    );
}

function FieldLegend({
    className,
    variant = "legend",
    ...props
}: ComponentProps<"legend"> & { variant?: "legend" | "label" }) {
    return (
        <legend
            data-slot="field-legend"
            data-variant={variant}
            className={cn(
                "mb-1.5 font-medium text-foreground/80 data-[variant=label]:text-sm data-[variant=legend]:text-base",
                className,
            )}
            {...props}
        />
    );
}

function FieldGroup({ className, ...props }: ComponentProps<"div">) {
    return (
        <div
            data-slot="field-group"
            className={cn(
                "group/field-group @container/field-group flex w-full flex-col gap-5 *:data-[slot=field-group]:gap-4",
                className,
            )}
            {...props}
        />
    );
}

const fieldVariants = cva("group/field flex w-full data-[invalid=true]:text-destructive", {
    variants: {
        orientation: {
            vertical: "flex-col gap-1.5 *:w-full [&>.sr-only]:w-auto",
            horizontal:
                "flex-row items-center gap-3 has-[>[data-slot=field-content]]:items-start *:data-[slot=field-label]:flex-auto has-[>[data-slot=field-content]]:[&>[role=checkbox],[role=radio]]:mt-0.5",
            responsive:
                "flex-col gap-1.5 *:w-full @md/field-group:flex-row @md/field-group:items-center @md/field-group:gap-3 @md/field-group:*:w-auto @md/field-group:has-[>[data-slot=field-content]]:items-start @md/field-group:*:data-[slot=field-label]:flex-auto [&>.sr-only]:w-auto @md/field-group:has-[>[data-slot=field-content]]:[&>[role=checkbox],[role=radio]]:mt-0.5",
        },
    },
    defaultVariants: {
        orientation: "vertical",
    },
});

function Field({
    className,
    orientation = "vertical",
    ...props
}: ComponentProps<"div"> & VariantProps<typeof fieldVariants>) {
    return (
        <div
            role="group"
            data-slot="field"
            data-orientation={orientation}
            className={cn(fieldVariants({ orientation }), className)}
            {...props}
        />
    );
}

function FieldContent({ className, ...props }: ComponentProps<"div">) {
    return (
        <div
            data-slot="field-content"
            className={cn(
                "group/field-content flex flex-1 flex-col gap-0.5 leading-snug",
                className,
            )}
            {...props}
        />
    );
}

function FieldLabel({ className, ...props }: ComponentProps<typeof Label>) {
    return (
        <Label
            data-slot="field-label"
            className={cn(
                "group/field-label peer/field-label flex w-fit gap-2 leading-snug group-data-[disabled=true]/field:opacity-50 has-[>[data-slot=field]]:w-full has-[>[data-slot=field]]:cursor-pointer has-[>[data-slot=field]]:flex-col has-[>[data-slot=field]]:rounded-xl has-[>[data-slot=field]]:ring-1 has-[>[data-slot=field]]:ring-border has-[>[data-slot=field]]:transition-shadow has-[>[data-slot=field]]:duration-feedback has-[>[data-slot=field]]:ease-feedback has-[>[data-slot=field]]:ring-inset has-[>[data-slot=field]]:not-has-[:disabled,[data-disabled]]:hover:ring-input has-[>[data-slot=field]]:has-data-checked:ring-2 has-[>[data-slot=field]]:has-data-checked:ring-primary has-[>[data-slot=field]]:has-[:focus-visible]:ring-2 has-[>[data-slot=field]]:has-[:focus-visible]:ring-ring *:data-[slot=field]:p-4",
                className,
            )}
            {...props}
        />
    );
}

function FieldTitle({ className, ...props }: ComponentProps<"div">) {
    return (
        <div
            data-slot="field-label"
            className={cn(
                "flex w-fit items-center gap-2 text-sm leading-snug font-medium text-foreground/80 group-data-[disabled=true]/field:opacity-50",
                className,
            )}
            {...props}
        />
    );
}

function FieldDescription({ className, ...props }: ComponentProps<"p">) {
    return (
        <p
            data-slot="field-description"
            className={cn(
                "text-left text-sm leading-normal font-normal text-muted-foreground group-has-data-horizontal/field:text-balance group-data-[disabled=true]/field:opacity-50 last:mt-0 nth-last-2:-mt-0.5 [&>a]:underline [&>a]:underline-offset-3 [&>a:hover]:text-foreground [[data-variant=legend]+&]:-mt-1.5",
                className,
            )}
            {...props}
        />
    );
}

function FieldSeparator({ children, className, ...props }: ComponentProps<"div">) {
    return (
        <div
            data-slot="field-separator"
            data-content={!!children}
            className={cn("flex h-5 items-center gap-2 text-sm", className)}
            {...props}
        >
            <Separator className="min-w-0 flex-1" />
            {children && (
                <>
                    <span
                        data-slot="field-separator-content"
                        className="shrink-0 text-muted-foreground"
                    >
                        {children}
                    </span>
                    <Separator className="min-w-0 flex-1" />
                </>
            )}
        </div>
    );
}

function FieldError({
    className,
    children,
    errors,
    ...props
}: ComponentProps<"div"> & { errors?: Array<{ message?: string } | undefined> }) {
    const shouldReduceMotion = useReducedMotion();
    const uniqueMessages = [
        ...new Set(errors?.flatMap((error) => (error?.message ? [error.message] : []))),
    ];
    const content: ReactNode =
        children ??
        (uniqueMessages.length > 1 ? (
            <ul className="ml-4 flex list-disc flex-col gap-1">
                {uniqueMessages.map((message) => (
                    <li key={message}>{message}</li>
                ))}
            </ul>
        ) : (
            uniqueMessages[0]
        ));

    if (!content) return null;

    return (
        <motion.div
            {...(props as HTMLMotionProps<"div">)}
            role="alert"
            data-slot="field-error"
            className={cn("text-sm font-normal text-destructive", className)}
            initial={shouldReduceMotion ? false : { opacity: 0, y: -2 }}
            animate={{ opacity: 1, y: 0 }}
            transition={transitions.reveal}
        >
            {content}
        </motion.div>
    );
}

export {
    Field,
    FieldLabel,
    FieldDescription,
    FieldError,
    FieldGroup,
    FieldLegend,
    FieldSeparator,
    FieldSet,
    FieldContent,
    FieldTitle,
};
