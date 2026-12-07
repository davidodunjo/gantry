import { useEffect, useState } from "react";
import CopyButton from "@/components/CopyButton";
import { cn } from "@/lib/utils";

type CodeBlockProps = {
    code: string;
    className?: string;
};

// A full source file with line numbers, syntax colours for light and dark, and a copy button.
// Shiki loads in the browser; until it has, the same lines render uncoloured so nothing shifts.
function CodeBlock({ code, className }: CodeBlockProps) {
    const [highlighted, setHighlighted] = useState<{ code: string; html: string } | null>(null);
    const html = highlighted?.code === code ? highlighted.html : null;

    useEffect(() => {
        let isCurrent = true;

        void import("shiki").then(({ codeToHtml }) =>
            codeToHtml(code, {
                lang: "tsx",
                themes: { light: "github-light", dark: "github-dark" },
                defaultColor: false,
            }).then((nextHtml) => {
                if (isCurrent) setHighlighted({ code, html: nextHtml });
            }),
        );

        return () => {
            isCurrent = false;
        };
    }, [code]);

    return (
        <div
            data-slot="code-block"
            className={cn(
                "relative rounded-xl bg-secondary ring-1 ring-border ring-inset",
                className,
            )}
        >
            <CopyButton text={code} className="absolute top-2 right-2 z-10" />

            {html ? (
                <div className="code-block" dangerouslySetInnerHTML={{ __html: html }} />
            ) : (
                <div className="code-block">
                    <pre>
                        <code>
                            {code.split("\n").map((line, lineIndex) => (
                                <span key={`${lineIndex}-${line}`} className="line">
                                    {line}
                                </span>
                            ))}
                        </code>
                    </pre>
                </div>
            )}
        </div>
    );
}

export default CodeBlock;
