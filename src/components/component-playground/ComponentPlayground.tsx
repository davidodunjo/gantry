import { cn } from "cn";
import { motion } from "motion/react";
import { type ReactNode, useState } from "react";
import PlaygroundCode from "@/components/component-playground/PlaygroundCode";
import CopyButton from "@/components/CopyButton";

const viewOptions = ["preview", "code"] as const;
const jsxTokenPattern = /<\/?[A-Za-z][\w.]*(?:"[^"]*"|\{(?:[^{}]|\{[^{}]*\})*\}|[^>"{])*>|[^<]+/g;
const jsxAttributePattern = /[\w-]+(?:=(?:"[^"]*"|\{(?:[^{}]|\{[^{}]*\})*\}))?/g;
// The widest line that fits the code view on a desktop column.
const maxCodeLineLength = 60;

function formatTag(tag: string, indent: string) {
    if (indent.length + tag.length <= maxCodeLineLength || !/^<[^/]/.test(tag)) {
        return [`${indent}${tag}`];
    }

    const tagName = tag.match(/^<[\w.]+/)?.[0] ?? tag;
    const attributes = tag.slice(tagName.length).match(jsxAttributePattern) ?? [];

    return [
        `${indent}${tagName}`,
        ...attributes.map((attribute) => `${indent}    ${attribute}`),
        `${indent}${tag.endsWith("/>") ? "/>" : ">"}`,
    ];
}

type ComponentPlaygroundProps = {
    code: string;
    stageKey?: string;
    tall?: boolean;
    controls: ReactNode;
    children: ReactNode;
};

function ComponentPlayground({
    code,
    stageKey,
    tall,
    controls,
    children,
}: ComponentPlaygroundProps) {
    const [view, setView] = useState<(typeof viewOptions)[number]>("preview");
    const jsxTokens = code.match(jsxTokenPattern) ?? [];
    const codeLines: string[] = [];
    let depth = 0;

    for (let tokenIndex = 0; tokenIndex < jsxTokens.length; tokenIndex++) {
        const token = jsxTokens[tokenIndex];
        const isOpeningTag = /^<[^/]/.test(token) && !token.endsWith("/>");
        const isClosingTag = token.startsWith("</");
        const textChild = jsxTokens[tokenIndex + 1];
        const closesAfterText = jsxTokens[tokenIndex + 2]?.startsWith("</");

        if (isOpeningTag && closesAfterText && !textChild.startsWith("<")) {
            const indent = "    ".repeat(depth);
            const closingTag = jsxTokens[tokenIndex + 2];
            const inlineLine = `${indent}${token}${textChild}${closingTag}`;
            const fitsOnOneLine = inlineLine.length <= maxCodeLineLength;

            codeLines.push(
                ...(fitsOnOneLine
                    ? [inlineLine]
                    : [
                          ...formatTag(token, indent),
                          `${indent}    ${textChild}`,
                          `${indent}${closingTag}`,
                      ]),
            );
            tokenIndex += 2;
            continue;
        }

        if (isClosingTag) depth--;
        codeLines.push(...formatTag(token, "    ".repeat(depth)));
        if (isOpeningTag) depth++;
    }

    const formattedCode = codeLines.join("\n");

    return (
        <div className="overflow-hidden rounded-3xl bg-card shadow-[inset_0_-2px_0_rgb(0_0_0/0.05),0_1px_2px_rgb(0_0_0/0.05)] ring-1 ring-input ring-inset">
            <div className="relative">
                <div className="absolute top-3 right-3 z-10 flex items-center gap-1">
                    {view === "code" && (
                        <CopyButton text={formattedCode} className="size-8 rounded-full" />
                    )}

                    <div
                        role="group"
                        aria-label="View"
                        className="flex rounded-full bg-accent p-0.5"
                    >
                        {viewOptions.map((option) => (
                            <button
                                key={option}
                                type="button"
                                aria-pressed={view === option}
                                onClick={() => setView(option)}
                                className="relative h-7 cursor-pointer rounded-full px-3 text-[13px] text-muted-foreground capitalize transition-colors duration-100 ease-linear hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring aria-pressed:text-foreground"
                            >
                                {view === option && (
                                    <motion.span
                                        layoutId="playground-view"
                                        className="absolute inset-0 rounded-full bg-thumb shadow-xs ring-1 ring-border ring-inset"
                                        transition={{
                                            type: "spring",
                                            bounce: 0.15,
                                            duration: 0.35,
                                        }}
                                    />
                                )}
                                <span className="relative">{option}</span>
                            </button>
                        ))}
                    </div>
                </div>

                <div
                    className={cn(
                        "relative grid grid-cols-[minmax(0,1fr)] place-items-center px-4 pt-16 pb-8 sm:px-6",
                        tall ? "min-h-[26rem]" : "min-h-64",
                        view === "code" && "invisible",
                    )}
                >
                    <div className="absolute inset-0 bg-[radial-gradient(var(--border)_1px,transparent_1px)] [mask-image:radial-gradient(ellipse_at_center,black,transparent_72%)] bg-size-[16px_16px]" />

                    <motion.div
                        key={stageKey ?? code}
                        className="relative max-w-full"
                        initial={{ opacity: 0.5, scale: 0.94 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ type: "spring", bounce: 0.25, duration: 0.35 }}
                    >
                        {children}
                    </motion.div>
                </div>

                {view === "code" && (
                    <motion.div
                        className="absolute inset-0"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ duration: 0.2 }}
                    >
                        <PlaygroundCode code={formattedCode} />
                    </motion.div>
                )}
            </div>

            <div className="flex flex-wrap gap-x-5 gap-y-3 px-3 pb-3 sm:px-4 sm:pb-4">
                {controls}
            </div>
        </div>
    );
}

export default ComponentPlayground;
