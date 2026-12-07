import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import CodeBlockDemoPreview, {
    codeBlockDemoLanguages,
    codeBlockDemoNumbers,
    codeBlockDemoTitles,
} from "@/components/code-block-demo/CodeBlockDemoPreview";
import ComponentPlayground from "@/components/component-playground/ComponentPlayground";
import PlaygroundControl from "@/components/component-playground/PlaygroundControl";
import ComponentPage from "@/components/ComponentPage";
import { validateBaseSearch } from "@/configs/componentBases";

export const Route = createFileRoute("/_docs/components/code-block")({
    validateSearch: validateBaseSearch,
    component: CodeBlockPage,
});

function CodeBlockPage() {
    const { base = "ui-sdk" } = Route.useSearch();
    const [lang, setLang] = useState<(typeof codeBlockDemoLanguages)[number]>("tsx");
    const [title, setTitle] = useState<(typeof codeBlockDemoTitles)[number]>("file name");
    const [numbers, setNumbers] = useState<(typeof codeBlockDemoNumbers)[number]>("on");

    return (
        <ComponentPage
            name="Code Block"
            description="Syntax-coloured code with optional line numbers, a file name and a copy button."
        >
            <ComponentPlayground
                stageKey={`${base}-${lang}-${title}-${numbers}`}
                controls={
                    <div className="flex flex-wrap gap-x-5 gap-y-4">
                        <PlaygroundControl
                            label="Language"
                            options={codeBlockDemoLanguages}
                            value={lang}
                            onChange={setLang}
                        />
                        <PlaygroundControl
                            label="Header"
                            options={codeBlockDemoTitles}
                            value={title}
                            onChange={setTitle}
                        />
                        <PlaygroundControl
                            label="Line numbers"
                            options={codeBlockDemoNumbers}
                            value={numbers}
                            onChange={setNumbers}
                        />
                    </div>
                }
            >
                <CodeBlockDemoPreview base={base} lang={lang} title={title} numbers={numbers} />
            </ComponentPlayground>
        </ComponentPage>
    );
}
