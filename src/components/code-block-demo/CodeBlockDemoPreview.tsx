import * as BaseCodeBlock from "@registry/bases/base/ui/code-block";
import * as UiSdkCodeBlock from "@registry/bases/ui-sdk/ui/code-block";
import type { ComponentBase } from "@/configs/componentBases";

export const codeBlockDemoLanguages = ["tsx", "bash", "json"] as const;
export const codeBlockDemoHeaders = ["file name", "none"] as const;
export const codeBlockDemoLineNumbers = ["on", "off"] as const;

type CodeBlockDemoPreviewProps = {
    base: ComponentBase;
    language: (typeof codeBlockDemoLanguages)[number];
    header: (typeof codeBlockDemoHeaders)[number];
    lineNumbers: (typeof codeBlockDemoLineNumbers)[number];
};

const samples = {
    tsx: {
        file: "Greeting.tsx",
        code: 'export function Greeting({ name }: { name: string }) {\n    return <p className="font-medium">Hello, {name}</p>;\n}',
    },
    bash: { file: "install.sh", code: "bun add @untitledui/icons\nbun run dev" },
    json: { file: "package.json", code: '{\n    "name": "gneiss",\n    "private": true\n}' },
};

function CodeBlockDemoPreview({ base, language, header, lineNumbers }: CodeBlockDemoPreviewProps) {
    const { CodeBlock } = base === "base" ? BaseCodeBlock : UiSdkCodeBlock;
    const sample = samples[language];

    return (
        <CodeBlock
            className="w-[28rem] max-w-full"
            code={sample.code}
            lang={language}
            title={header === "none" ? undefined : sample.file}
            lineNumbers={lineNumbers === "on"}
        />
    );
}

export default CodeBlockDemoPreview;
