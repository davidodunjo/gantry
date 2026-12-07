import { createFileRoute } from "@tanstack/react-router";
import ComponentPage from "@/components/ComponentPage";
import PopoverDemoPreview, {
    popoverDemoAligns,
} from "@/components/popover-demo/PopoverDemoPreview";
import { demoSides } from "@/configs/demoOptions";
import { useComponentBase } from "@/hooks/useComponentBase";
import { usePlayground } from "@/hooks/usePlayground";

export const Route = createFileRoute("/_docs/components/popover")({ component: PopoverPage });

function PopoverPage() {
    const base = useComponentBase();
    const playground = usePlayground({
        side: { options: demoSides, initial: "bottom", restage: false },
        align: { options: popoverDemoAligns, initial: "center", restage: false },
    });

    return (
        <ComponentPage
            name="Popover"
            description="Shows rich content in a floating panel next to the control that opened it."
            playground={playground}
        >
            <PopoverDemoPreview base={base} {...playground.values} />
        </ComponentPage>
    );
}
