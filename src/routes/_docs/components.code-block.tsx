import { createFileRoute } from "@tanstack/react-router";
import CodeBlockDemoPreview, {
    codeBlockDemoHeaders,
    codeBlockDemoLanguages,
    codeBlockDemoLineNumbers,
} from "@/components/code-block-demo/CodeBlockDemoPreview";
import ComponentPage from "@/components/ComponentPage";
import { useComponentBase } from "@/hooks/useComponentBase";
import { usePlayground } from "@/hooks/usePlayground";

export const Route = createFileRoute("/_docs/components/code-block")({
    component: CodeBlockPage,
});

function CodeBlockPage() {
    const base = useComponentBase();
    const playground = usePlayground({
        language: { options: codeBlockDemoLanguages, initial: "tsx" },
        header: { options: codeBlockDemoHeaders, initial: "file name" },
        lineNumbers: { options: codeBlockDemoLineNumbers, initial: "on" },
    });

    return (
        <ComponentPage
            name="Code Block"
            description="Syntax-coloured code with optional line numbers, a file name and a copy button."
            playground={playground}
        >
            <CodeBlockDemoPreview base={base} {...playground.values} />
        </ComponentPage>
    );
}
