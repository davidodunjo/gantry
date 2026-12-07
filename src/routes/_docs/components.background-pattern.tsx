import {
    backgroundPatternNames,
    backgroundPatternSizeNames,
} from "@registry/styles/background-pattern-parts";
import { createFileRoute } from "@tanstack/react-router";
import BackgroundPatternDemoPreview from "@/components/background-pattern-demo/BackgroundPatternDemoPreview";
import ComponentPage from "@/components/ComponentPage";
import { useComponentBase } from "@/hooks/useComponentBase";
import { usePlayground } from "@/hooks/usePlayground";

export const Route = createFileRoute("/_docs/components/background-pattern")({
    component: BackgroundPatternPage,
});

function BackgroundPatternPage() {
    const base = useComponentBase();
    const playground = usePlayground({
        pattern: { options: backgroundPatternNames, initial: "grid" },
        size: { options: backgroundPatternSizeNames, initial: "md" },
    });

    return (
        <ComponentPage
            name="Background Pattern"
            description="A faded circle, square or grid drawn behind a section."
            playground={playground}
        >
            <BackgroundPatternDemoPreview base={base} {...playground.values} />
        </ComponentPage>
    );
}
