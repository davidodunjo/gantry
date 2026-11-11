import { createFileRoute } from "@tanstack/react-router";
import { AlertCircle, FileCode01 } from "@untitledui/icons";
import { useState } from "react";
import ComponentPlayground from "@/components/component-playground/ComponentPlayground";
import PlaygroundControl from "@/components/component-playground/PlaygroundControl";
import ComponentPage from "@/components/ComponentPage";
import {
    CodeBlock,
    CodeBlockActions,
    CodeBlockContent,
    CodeBlockCopyButton,
    CodeBlockHeader,
    CodeBlockTitle,
} from "@/components/ui/code-block";

const variantOptions = ["default", "destructive"] as const;
const sizeOptions = ["default", "md"] as const;
const headerOptions = ["shown", "hidden"] as const;
const lineNumberOptions = ["off", "on"] as const;
const wrapOptions = ["off", "on"] as const;

const configCode = `{
    "$schema": "https://ui.shadcn.com/schema.json",
    "style": "base-nova",
    "registries": {
        "@gantry": "https://example.com/r/{name}.json"
    }
}`;

const errorCode = `error: Could not resolve "@/components/ui/button"
    at src/components/ui/code-block.tsx:6:24
1 error building "./src/main.tsx"`;

export const Route = createFileRoute("/_docs/components/code-block")({
    component: CodeBlockPage,
});

function CodeBlockPage() {
    const [variant, setVariant] = useState<(typeof variantOptions)[number]>("default");
    const [size, setSize] = useState<(typeof sizeOptions)[number]>("default");
    const [header, setHeader] = useState<(typeof headerOptions)[number]>("shown");
    const [lineNumbers, setLineNumbers] = useState<(typeof lineNumberOptions)[number]>("off");
    const [wrap, setWrap] = useState<(typeof wrapOptions)[number]>("off");
    const isDestructive = variant === "destructive";
    const code = isDestructive ? errorCode : configCode;
    const TitleIcon = isDestructive ? AlertCircle : FileCode01;
    const title = isDestructive ? "Build failed" : "components.json";
    const rootProps = `${isDestructive ? ' variant="destructive"' : ""}${size === "md" ? ' size="md"' : ""}`;
    const contentProps = `${lineNumbers === "on" ? " lineNumbers" : ""}${wrap === "on" ? " wrap" : ""}`;
    const actionsCode = "<CodeBlockActions><CodeBlockCopyButton value={code} /></CodeBlockActions>";
    const headerCode =
        header === "shown"
            ? `<CodeBlockHeader><CodeBlockTitle><${isDestructive ? "AlertCircle" : "FileCode01"} />${title}</CodeBlockTitle>${actionsCode}</CodeBlockHeader>`
            : actionsCode;
    const actions = (
        <CodeBlockActions>
            <CodeBlockCopyButton value={code} />
        </CodeBlockActions>
    );

    return (
        <ComponentPage name="Code Block" description="Shows code in a frame that scrolls and copies.">
            <ComponentPlayground
                code={`<CodeBlock${rootProps} className="w-lg max-w-full">${headerCode}<CodeBlockContent${contentProps}>{code}</CodeBlockContent></CodeBlock>`}
                controls={
                    <>
                        <PlaygroundControl
                            label="Variant"
                            options={variantOptions}
                            value={variant}
                            onChange={setVariant}
                        />
                        <PlaygroundControl
                            label="Size"
                            options={sizeOptions}
                            value={size}
                            onChange={setSize}
                        />
                        <PlaygroundControl
                            label="Header"
                            options={headerOptions}
                            value={header}
                            onChange={setHeader}
                        />
                        <PlaygroundControl
                            label="Line numbers"
                            options={lineNumberOptions}
                            value={lineNumbers}
                            onChange={setLineNumbers}
                        />
                        <PlaygroundControl
                            label="Wrap"
                            options={wrapOptions}
                            value={wrap}
                            onChange={setWrap}
                        />
                    </>
                }
            >
                <CodeBlock variant={variant} size={size} className="w-lg max-w-full">
                    {header === "shown" ? (
                        <CodeBlockHeader>
                            <CodeBlockTitle>
                                <TitleIcon />
                                {title}
                            </CodeBlockTitle>
                            {actions}
                        </CodeBlockHeader>
                    ) : (
                        actions
                    )}
                    <CodeBlockContent
                        lineNumbers={lineNumbers === "on"}
                        wrap={wrap === "on"}
                    >
                        {code}
                    </CodeBlockContent>
                </CodeBlock>
            </ComponentPlayground>
        </ComponentPage>
    );
}
