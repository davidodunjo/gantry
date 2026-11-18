import { useId, type ReactNode } from "react";
import { SampleBoard, type SampleAxis } from "@/components/ui/sample-board";

type Direction = {
    id: string;
    label: string;
    term: string;
    explain: string;
    tokens: string;
};

function scopeTokens(css: string, scope: string) {
    return css
        .replace(/@media[^{]*\{\s*:root\s*\{[^}]*\}\s*\}/g, "")
        .replace(/:root\s*\{/g, `${scope} {`)
        .replace(/\.dark\s*\{/g, `.dark ${scope} {`);
}

function PresetScope({
    id,
    tokens,
    children,
}: {
    id: string;
    tokens: string;
    children: ReactNode;
}) {
    const scopeId = useId().replace(/:/g, "");
    const scope = `[data-preset-scope="${scopeId}"]`;

    return (
        <div
            data-preset={id}
            data-preset-scope={scopeId}
            className="flex w-full justify-center rounded-lg bg-background p-6 font-sans text-foreground"
        >
            <style>{scopeTokens(tokens, scope)}</style>
            {children}
        </div>
    );
}

const directionAxis: SampleAxis = {
    term: "Direction",
    explain:
        "the overall personality: colour, type, radius, motion and sound chosen together before any detail",
};

function DirectionBoard({
    id = "direction",
    directions,
    sample,
}: {
    id?: string;
    directions: Direction[];
    sample: ReactNode;
}) {
    return (
        <SampleBoard
            id={id}
            title="Direction"
            question="Which of these should the whole product feel like?"
            axis={directionAxis}
            stageClassName="p-0"
            variants={directions.map((direction) => ({
                id: direction.id,
                label: direction.label,
                term: direction.term,
                explain: direction.explain,
                render: (
                    <PresetScope id={direction.id} tokens={direction.tokens}>
                        {sample}
                    </PresetScope>
                ),
            }))}
        />
    );
}

export { DirectionBoard, PresetScope, type Direction };
