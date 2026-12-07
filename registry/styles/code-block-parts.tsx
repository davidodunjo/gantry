import { type ComponentProps, useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";
import { codeBlockScrollClassName } from "./code-block";

type Highlighted = { key: string; html: string };

// The coloured code, shared by both bases. Shiki loads in the browser (it is large, so it is
// fetched on first use); until it has, the same lines render plain so nothing shifts. Colours for
// both themes are written as variables and the page picks one (styles.css, `.code-block`).
function CodeBlockCode({
    className,
    code,
    lang = "tsx",
    lineNumbers = true,
    ...props
}: Omit<ComponentProps<"div">, "children"> & {
    code: string;
    // Any language Shiki knows, such as "ts", "bash" or "json".
    lang?: string;
    lineNumbers?: boolean;
}) {
    const [highlighted, setHighlighted] = useState<Highlighted | null>(null);
    const key = `${lang}\n${code}`;
    const html = highlighted?.key === key ? highlighted.html : null;

    useEffect(() => {
        let isCurrent = true;

        void import("shiki")
            .then(({ codeToHtml }) =>
                codeToHtml(code, {
                    lang,
                    themes: { light: "github-light", dark: "github-dark" },
                    defaultColor: false,
                }),
            )
            .then((nextHtml) => {
                if (isCurrent) setHighlighted({ key, html: nextHtml });
            })
            .catch(() => {
                // An unknown language stays plain.
            });

        return () => {
            isCurrent = false;
        };
    }, [code, lang, key]);

    return (
        <div
            data-slot="code-block-code"
            data-numbers={lineNumbers}
            // eslint-disable-next-line jsx-a11y/no-noninteractive-tabindex -- a scrollable code region must be reachable by keyboard
            tabIndex={0}
            className={cn("code-block", codeBlockScrollClassName, className)}
            {...props}
        >
            {html ? (
                <div dangerouslySetInnerHTML={{ __html: html }} />
            ) : (
                <pre>
                    <code>
                        {code.split("\n").map((line, index) => (
                            <span key={`${index}-${line}`} className="line">
                                {line}
                            </span>
                        ))}
                    </code>
                </pre>
            )}
        </div>
    );
}

// Copies text and reports for 1.5 seconds that it did.
function useCopy(text: string) {
    const [isCopied, setIsCopied] = useState(false);
    const timer = useRef<ReturnType<typeof setTimeout>>(undefined);

    useEffect(() => () => clearTimeout(timer.current), []);

    async function copy() {
        await navigator.clipboard.writeText(text);
        setIsCopied(true);
        clearTimeout(timer.current);
        timer.current = setTimeout(() => setIsCopied(false), 1500);
    }

    return { isCopied, copy };
}

export { CodeBlockCode, useCopy };
