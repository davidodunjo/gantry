import { Check, Copy01 } from "@untitledui/icons";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "cn";
import { AnimatePresence, motion } from "motion/react";
import { type ComponentProps, useEffect, useState } from "react";
import { Button } from "@/components/ui/button";

const codeBlockVariants = cva(
    "group/code-block relative flex w-full min-w-0 flex-col overflow-hidden rounded-xl bg-card text-[13px] shadow-xs ring-1 transition-[box-shadow] duration-100 ease-linear ring-inset data-[size=md]:text-sm has-[>[data-slot=code-block-content]:focus-visible]:ring-2 has-[>[data-slot=code-block-content]:focus-visible]:ring-ring",
    {
        variants: {
            variant: {
                default: "text-foreground/80 ring-border",
                destructive: "text-destructive ring-destructive/30",
            },
        },
        defaultVariants: {
            variant: "default",
        },
    },
);

function CodeBlock({
    className,
    variant = "default",
    size = "default",
    ...props
}: ComponentProps<"div"> &
    VariantProps<typeof codeBlockVariants> & { size?: "default" | "md" }) {
    return (
        <div
            data-slot="code-block"
            data-variant={variant}
            data-size={size}
            className={cn(codeBlockVariants({ variant }), className)}
            {...props}
        />
    );
}

function CodeBlockHeader({ className, ...props }: ComponentProps<"div">) {
    return (
        <div
            data-slot="code-block-header"
            className={cn(
                "flex min-w-0 shrink-0 items-center gap-2 px-4 pt-3 text-muted-foreground group-data-[size=md]/code-block:px-5 group-data-[size=md]/code-block:pt-3.5 group-data-[variant=destructive]/code-block:text-destructive *:has-[>[data-slot=code-block-title]]:min-w-0",
                className,
            )}
            {...props}
        />
    );
}

function CodeBlockTitle({ className, ...props }: ComponentProps<"div">) {
    return (
        <div
            data-slot="code-block-title"
            className={cn(
                "min-w-0 truncate font-sans text-sm font-medium text-foreground/80 group-data-[variant=destructive]/code-block:text-destructive [&_svg]:pointer-events-none [&_svg]:inline-block [&_svg]:align-middle [&_svg:not([class*='size-'])]:size-4 *:[svg]:me-1.5 *:[svg]:text-foreground/40 group-data-[variant=destructive]/code-block:*:[svg]:text-destructive",
                className,
            )}
            {...props}
        />
    );
}

function CodeBlockActions({ className, ...props }: ComponentProps<"div">) {
    return (
        <div
            data-slot="code-block-actions"
            className={cn(
                "ms-auto -my-1.5 -me-2 flex shrink-0 items-center gap-1 [[data-slot=code-block]>&]:absolute [[data-slot=code-block]>&]:end-2 [[data-slot=code-block]>&]:top-2 [[data-slot=code-block]>&]:z-10 [[data-slot=code-block]>&]:m-0 [[data-slot=code-block]>&]:opacity-0 [[data-slot=code-block]>&]:transition-opacity [[data-slot=code-block]>&]:duration-100 [[data-slot=code-block]>&]:ease-linear [[data-slot=code-block]>&]:group-focus-within/code-block:opacity-100 [[data-slot=code-block]>&]:group-hover/code-block:opacity-100 [[data-slot=code-block]>&]:pointer-coarse:opacity-100 [[data-slot=code-block]>&]:*:[button]:bg-card [[data-slot=code-block]>&]:*:[button]:shadow-xs [[data-slot=code-block]>&]:*:[button]:ring-1 [[data-slot=code-block]>&]:*:[button]:ring-border [[data-slot=code-block]>&]:*:[button]:ring-inset [[data-slot=code-block]>&]:*:[button]:hover:bg-[color-mix(in_srgb,var(--card),var(--foreground)_4%)]",
                className,
            )}
            {...props}
        />
    );
}

function CodeBlockCopyButton({
    value,
    variant = "ghost",
    size = "icon-xs",
    className,
    onClick,
    ...props
}: ComponentProps<typeof Button> & { value: string }) {
    const [isCopied, setIsCopied] = useState(false);

    useEffect(() => {
        if (!isCopied) return;

        const timeout = setTimeout(() => setIsCopied(false), 2000);
        return () => clearTimeout(timeout);
    }, [isCopied]);

    return (
        <>
            <Button
                data-slot="code-block-copy-button"
                data-copied={isCopied || undefined}
                variant={variant}
                size={size}
                aria-label={isCopied ? "Copied" : "Copy"}
                className={className}
                onClick={(event) => {
                    onClick?.(event);
                    navigator.clipboard
                        .writeText(value)
                        .then(() => setIsCopied(true))
                        .catch(() => {});
                }}
                {...props}
            >
                <AnimatePresence mode="popLayout" initial={false}>
                    <motion.span
                        key={isCopied ? "copied" : "copy"}
                        initial={{ opacity: 0, scale: 0.7 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.7 }}
                        transition={{ duration: 0.12 }}
                    >
                        {isCopied ? <Check /> : <Copy01 />}
                    </motion.span>
                </AnimatePresence>
            </Button>
            <span aria-live="polite" className="sr-only">
                {isCopied ? "Copied" : ""}
            </span>
        </>
    );
}

function CodeBlockContent({
    className,
    children,
    style,
    wrap = false,
    lineNumbers = false,
    startLine = 1,
    ...props
}: ComponentProps<"pre"> & {
    wrap?: boolean;
    lineNumbers?: boolean;
    startLine?: number;
}) {
    return (
        <pre
            data-slot="code-block-content"
            data-wrap={wrap || undefined}
            data-numbered={lineNumbers || undefined}
            dir="ltr"
            tabIndex={0}
            style={{ counterReset: `line ${startLine - 1}`, ...style }}
            className={cn(
                "no-scrollbar min-h-0 min-w-0 scroll-fade-x overflow-auto px-4 py-3.5 text-start font-mono leading-5 outline-none group-has-data-[slot=code-block-footer]/code-block:pb-2 group-has-data-[slot=code-block-header]/code-block:pt-2 group-data-[size=md]/code-block:px-5 group-data-[size=md]/code-block:py-4 group-data-[size=md]/code-block:leading-6 data-wrap:scroll-fade-y data-wrap:wrap-break-word data-wrap:whitespace-pre-wrap group-data-[size=md]/code-block:group-has-data-[slot=code-block-header]/code-block:pt-2.5",
                className,
            )}
            {...props}
        >
            <code
                data-slot="code-block-code"
                className="grid min-h-lh min-w-max content-start in-data-numbered:grid-cols-[auto_1fr] in-data-wrap:min-w-0"
            >
                {lineNumbers && typeof children === "string"
                    ? children
                          .replace(/\n$/, "")
                          .split("\n")
                          .map((line, index) => <CodeBlockLine key={index}>{line}</CodeBlockLine>)
                    : children}
            </code>
        </pre>
    );
}

const codeBlockLineVariants = cva(
    "relative -mx-4 block min-h-lh px-4 group-data-[size=md]/code-block:-mx-5 group-data-[size=md]/code-block:px-5 after:absolute after:start-1.5 after:top-0 after:select-none in-data-numbered:col-span-2 in-data-numbered:grid in-data-numbered:grid-cols-subgrid in-data-numbered:gap-x-4 in-data-numbered:[counter-increment:line] in-data-numbered:before:min-w-5 in-data-numbered:before:text-end in-data-numbered:before:text-foreground/40 in-data-numbered:before:content-[counter(line)] in-data-numbered:before:select-none in-data-numbered:supports-[content:counter(line)_/_'']:before:content-[counter(line)_/_''] group-data-[size=md]/code-block:after:start-2",
    {
        variants: {
            variant: {
                default: "",
                added: "bg-accent after:text-muted-foreground after:content-['+']",
                removed:
                    "bg-destructive/10 after:text-destructive after:content-['−'] dark:bg-destructive/15",
                highlighted: "bg-accent",
            },
        },
        defaultVariants: {
            variant: "default",
        },
    },
);

function CodeBlockLine({
    className,
    variant = "default",
    children,
    ...props
}: ComponentProps<"span"> & VariantProps<typeof codeBlockLineVariants>) {
    // An empty line holds a newline so copying a selection keeps blank lines.
    const isEmpty =
        children === undefined ||
        children === null ||
        children === "" ||
        (Array.isArray(children) && children.length === 0);

    return (
        <span
            data-slot="code-block-line"
            data-variant={variant}
            className={cn(codeBlockLineVariants({ variant }), className)}
            {...props}
        >
            <span data-slot="code-block-line-content" className="min-w-0">
                {isEmpty ? "\n" : children}
            </span>
        </span>
    );
}

function CodeBlockFooter({ className, ...props }: ComponentProps<"div">) {
    return (
        <div
            data-slot="code-block-footer"
            className={cn(
                "flex min-w-0 shrink-0 items-center gap-2 px-4 pb-3 font-sans text-xs text-muted-foreground group-data-[size=md]/code-block:px-5 group-data-[size=md]/code-block:pb-3.5 group-data-[size=md]/code-block:text-sm",
                className,
            )}
            {...props}
        />
    );
}

export {
    CodeBlock,
    CodeBlockHeader,
    CodeBlockTitle,
    CodeBlockActions,
    CodeBlockCopyButton,
    CodeBlockContent,
    CodeBlockLine,
    CodeBlockFooter,
    codeBlockVariants,
};
