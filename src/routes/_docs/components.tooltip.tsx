import { createFileRoute } from "@tanstack/react-router";
import ComponentPlayground from "@/components/component-playground/ComponentPlayground";
import ComponentPage from "@/components/ComponentPage";
import TooltipDemoControls from "@/components/tooltip-demo/TooltipDemoControls";
import TooltipDemoPreview from "@/components/tooltip-demo/TooltipDemoPreview";
import { validateBaseSearch } from "@/configs/componentBases";
import { useTooltipDemo } from "@/hooks/useTooltipDemo";

export const Route = createFileRoute("/_docs/components/tooltip")({
    validateSearch: validateBaseSearch,
    component: TooltipPage,
});

function TooltipPage() {
    const { base = "ui-sdk" } = Route.useSearch();
    const demo = useTooltipDemo();

    return (
        <ComponentPage
            name="Tooltip"
            description="Names or explains a control when the pointer rests on it or it takes keyboard focus."
        >
            <ComponentPlayground stageKey={base} controls={<TooltipDemoControls demo={demo} />}>
                <TooltipDemoPreview demo={demo} base={base} />
            </ComponentPlayground>
        </ComponentPage>
    );
}
