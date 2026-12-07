import {
    codeBlockClassName,
    codeBlockCopyClassName,
    codeBlockFloatingCopyClassName,
    codeBlockHeaderClassName,
    codeBlockLanguageClassName,
    codeBlockTitleClassName,
} from "@registry/styles/code-block";
import { CodeBlockCode, useCopy } from "@registry/styles/code-block-parts";
import { Check, Copy01 } from "@untitledui/icons";
import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";
import { Button } from "./button";
import { Tooltip, TooltipContent, TooltipTrigger } from "./tooltip";

function CodeBlockCopy({ code, className }: { code: string; className?: string }) {
    const { isCopied, copy } = useCopy(code);
    const label = isCopied ? "Copied" : "Copy";

    return (
        <Tooltip>
            <TooltipTrigger
                render={
                    <Button
                        data-slot="code-block-copy"
                        variant="ghost"
                        size="icon-xs"
                        aria-label={label}
                        className={cn(codeBlockCopyClassName, className)}
                        onClick={copy}
                    />
                }
            >
                {isCopied ? <Check /> : <Copy01 />}
            </TooltipTrigger>
            <TooltipContent>{label}</TooltipContent>
        </Tooltip>
    );
}

type CodeBlockProps = Omit<ComponentProps<"figure">, "children"> & {
    code: string;
    // Any language Shiki knows. Shown in the header and used to colour the code.
    lang?: string;
    // A file name for the header. Without it there is no header, only a floating copy button.
    title?: string;
    lineNumbers?: boolean;
};

function CodeBlock({
    className,
    code,
    lang = "tsx",
    title,
    lineNumbers = true,
    ...props
}: CodeBlockProps) {
    return (
        <figure data-slot="code-block" className={cn(codeBlockClassName, className)} {...props}>
            {title ? (
                <figcaption data-slot="code-block-header" className={codeBlockHeaderClassName}>
                    <span className={codeBlockTitleClassName}>{title}</span>
                    <span className={codeBlockLanguageClassName}>{lang}</span>
                    <CodeBlockCopy code={code} />
                </figcaption>
            ) : (
                <CodeBlockCopy code={code} className={codeBlockFloatingCopyClassName} />
            )}
            <CodeBlockCode code={code} lang={lang} lineNumbers={lineNumbers} />
        </figure>
    );
}

export { CodeBlock, CodeBlockCode };
