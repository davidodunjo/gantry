import {
    fieldClassNames,
    fieldContentClassName,
    fieldDescriptionClassName,
    fieldErrorClassName,
    fieldGroupClassName,
    fieldLabelClassName,
    fieldLegendClassName,
    labelClassName,
    fieldSeparatorClassName,
    fieldSeparatorContentClassName,
    fieldSeparatorLineClassName,
    fieldSetClassName,
    fieldTitleClassName,
} from "@registry/styles/field";
import {
    Field as FieldPrimitive,
    FieldDescription as FieldDescriptionPrimitive,
    FieldError as FieldErrorPrimitive,
    FieldLabel as FieldLabelPrimitive,
    FieldLegend as FieldLegendPrimitive,
    FieldSet as FieldSetPrimitive,
} from "@ui-sdk/react/field";
import { type ComponentProps, type ReactNode, useMemo } from "react";
import { cn } from "@/lib/utils";

type Styled<Props> = Omit<Props, "className"> & { className?: string };

function FieldSet({ className, ...props }: Styled<ComponentProps<typeof FieldSetPrimitive>>) {
    return (
        <FieldSetPrimitive
            data-slot="field-set"
            className={cn(fieldSetClassName, className)}
            {...props}
        />
    );
}

function FieldLegend({
    className,
    variant = "legend",
    ...props
}: Styled<ComponentProps<typeof FieldLegendPrimitive>> & { variant?: "legend" | "label" }) {
    return (
        <FieldLegendPrimitive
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

type FieldProps = Styled<ComponentProps<typeof FieldPrimitive>> & {
    orientation?: "vertical" | "horizontal" | "responsive";
};

// UI SDK's Field links its label, description, error and control, so no ids are needed.
function Field({ className, orientation = "vertical", ...props }: FieldProps) {
    return (
        <FieldPrimitive
            role="group"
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

function FieldLabel({ className, ...props }: Styled<ComponentProps<typeof FieldLabelPrimitive>>) {
    return (
        <FieldLabelPrimitive
            className={cn(labelClassName, fieldLabelClassName, className)}
            {...props}
        />
    );
}

function FieldTitle({ className, ...props }: ComponentProps<"div">) {
    return (
        <div data-slot="field-label" className={cn(fieldTitleClassName, className)} {...props} />
    );
}

function FieldDescription({
    className,
    ...props
}: Styled<ComponentProps<typeof FieldDescriptionPrimitive>>) {
    return (
        <FieldDescriptionPrimitive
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

type FieldErrorProps = Styled<ComponentProps<typeof FieldErrorPrimitive>> & {
    errors?: Array<{ message?: string } | undefined>;
};

// Shows `children` or the messages in `errors`, or the browser's own message for the control.
function FieldError({ className, children, errors, ...props }: FieldErrorProps) {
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

    return (
        <FieldErrorPrimitive
            match={errors?.length ? true : undefined}
            className={cn(fieldErrorClassName, className)}
            {...props}
        >
            {content}
        </FieldErrorPrimitive>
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
