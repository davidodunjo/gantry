import { createFileRoute } from "@tanstack/react-router";
import ComponentPage from "@/components/ComponentPage";
import SectionDividerDemoPreview, {
    sectionDividerDemoWidths,
} from "@/components/section-divider-demo/SectionDividerDemoPreview";
import { useComponentBase } from "@/hooks/useComponentBase";
import { usePlayground } from "@/hooks/usePlayground";

export const Route = createFileRoute("/_docs/components/section-divider")({
    component: SectionDividerPage,
});

function SectionDividerPage() {
    const base = useComponentBase();
    const playground = usePlayground({
        width: { options: sectionDividerDemoWidths, initial: "column" },
    });

    return (
        <ComponentPage
            name="Section Divider"
            description="A thin rule that separates the sections of a page."
            playground={playground}
        >
            <SectionDividerDemoPreview base={base} {...playground.values} />
        </ComponentPage>
    );
}
