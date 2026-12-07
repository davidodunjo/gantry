import * as BaseCodeBlock from "@registry/bases/base/ui/code-block";
import * as UiSdkCodeBlock from "@registry/bases/ui-sdk/ui/code-block";
import type { ComponentBase } from "@/configs/componentBases";

export const codeBlockDemoLanguages = ["tsx", "bash", "json"] as const;
export const codeBlockDemoTitles = ["file name", "none"] as const;
export const codeBlockDemoNumbers = ["on", "off"] as const;

type CodeBlockDemoPreviewProps = {
    base: ComponentBase;
    lang: (typeof codeBlockDemoLanguages)[number];
    title: (typeof codeBlockDemoTitles)[number];
    numbers: (typeof codeBlockDemoNumbers)[number];
};

const samples = {
    tsx: {
        file: "Greeting.tsx",
        code: 'export function Greeting({ name }: { name: string }) {\n    return <p className="font-medium">Hello, {name}</p>;\n}',
    },
    bash: { file: "install.sh", code: "bun add @untitledui/icons\nbun run dev" },
    json: { file: "package.json", code: '{\n    "name": "gneiss",\n    "private": true\n}' },
};

function CodeBlockDemoPreview({ base, lang, title, numbers }: CodeBlockDemoPreviewProps) {
    const { CodeBlock } = base === "base" ? BaseCodeBlock : UiSdkCodeBlock;
    const sample = samples[lang];

    return (
        <CodeBlock
            className="w-[28rem] max-w-full"
            code={sample.code}
            lang={lang}
            title={title === "none" ? undefined : sample.file}
            lineNumbers={numbers === "on"}
        />
    );
}

export default CodeBlockDemoPreview;
