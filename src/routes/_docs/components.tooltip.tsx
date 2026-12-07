import { createFileRoute } from "@tanstack/react-router";
import ComponentPage from "@/components/ComponentPage";
import TooltipDemoPreview from "@/components/tooltip-demo/TooltipDemoPreview";
import { demoSides } from "@/configs/demoOptions";
import { useComponentBase } from "@/hooks/useComponentBase";
import { usePlayground } from "@/hooks/usePlayground";

export const Route = createFileRoute("/_docs/components/tooltip")({ component: TooltipPage });

function TooltipPage() {
    const base = useComponentBase();
    const playground = usePlayground({
        side: { options: demoSides, initial: "top", restage: false },
    });

    return (
        <ComponentPage
            name="Tooltip"
            description="Names or explains a control when the pointer rests on it or it takes keyboard focus."
            playground={playground}
        >
            <TooltipDemoPreview base={base} {...playground.values} />
        </ComponentPage>
    );
}
