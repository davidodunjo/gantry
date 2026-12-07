import { Label } from "@registry/bases/base/ui/label";
import {
    fieldClassNames,
    fieldContentClassName,
    fieldDescriptionClassName,
    fieldErrorClassName,
    fieldGroupClassName,
    fieldLabelClassName,
    fieldLegendClassName,
    fieldSeparatorClassName,
    fieldSeparatorContentClassName,
    fieldSeparatorLineClassName,
    fieldSetClassName,
    fieldTitleClassName,
} from "@registry/styles/field";
import { type ComponentProps, type ReactNode, useMemo } from "react";
import { cn } from "@/lib/utils";

// Base UI's own Field is not used: shadcn's Field on Base UI is plain markup, with ids and htmlFor
// set by hand, and Gantry's follows it.
function FieldSet({ className, ...props }: ComponentProps<"fieldset">) {
    return (
        <fieldset data-slot="field-set" className={cn(fieldSetClassName, className)} {...props} />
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
            className={cn(fieldLegendClassName, className)}
            {...props}
        />
    );
}

function FieldGroup({ className, ...props }: ComponentProps<"div">) {
    return (
        <div data-slot="field-group" className={cn(fieldGroupClassName, className)} {...props} />
    );
}

function Field({
    className,
    orientation = "vertical",
    ...props
}: ComponentProps<"div"> & { orientation?: "vertical" | "horizontal" | "responsive" }) {
    return (
        <div
            role="group"
            data-slot="field"
            data-orientation={orientation}
            className={cn(fieldClassNames.base, fieldClassNames[orientation], className)}
            {...props}
        />
    );
}

function FieldContent({ className, ...props }: ComponentProps<"div">) {
    return (
        <div
            data-slot="field-content"
            className={cn(fieldContentClassName, className)}
            {...props}
        />
    );
}

function FieldLabel({ className, ...props }: ComponentProps<typeof Label>) {
    return (
        <Label data-slot="field-label" className={cn(fieldLabelClassName, className)} {...props} />
    );
}

function FieldTitle({ className, ...props }: ComponentProps<"div">) {
    return (
        <div data-slot="field-label" className={cn(fieldTitleClassName, className)} {...props} />
    );
}

function FieldDescription({ className, ...props }: ComponentProps<"p">) {
    return (
        <p
            data-slot="field-description"
            className={cn(fieldDescriptionClassName, className)}
            {...props}
        />
    );
}

function FieldSeparator({
    children,
    className,
    ...props
}: ComponentProps<"div"> & { children?: ReactNode }) {
    return (
        <div
            data-slot="field-separator"
            data-content={!!children}
            className={cn(fieldSeparatorClassName, className)}
            {...props}
        >
            <div className={fieldSeparatorLineClassName} />
            {children ? (
                <span
                    data-slot="field-separator-content"
                    className={fieldSeparatorContentClassName}
                >
                    {children}
                </span>
            ) : null}
        </div>
    );
}

function FieldError({
    className,
    children,
    errors,
    ...props
}: ComponentProps<"div"> & { errors?: Array<{ message?: string } | undefined> }) {
    const content = useMemo(() => {
        if (children) return children;
        if (!errors?.length) return null;
        const messages = [...new Set(errors.map((error) => error?.message).filter(Boolean))];
        if (messages.length === 1) return messages[0];
        return (
            <ul className="ms-4 flex list-disc flex-col gap-1">
                {messages.map((message) => (
                    <li key={message}>{message}</li>
                ))}
            </ul>
        );
    }, [children, errors]);

    if (!content) return null;

    return (
        <div
            role="alert"
            data-slot="field-error"
            className={cn(fieldErrorClassName, className)}
            {...props}
        >
            {content}
        </div>
    );
}

export {
    Field,
    FieldContent,
    FieldDescription,
    FieldError,
    FieldGroup,
    FieldLabel,
    FieldLegend,
    FieldSeparator,
    FieldSet,
    FieldTitle,
};
