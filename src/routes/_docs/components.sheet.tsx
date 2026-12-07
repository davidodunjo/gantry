import { createFileRoute } from "@tanstack/react-router";
import ComponentPage from "@/components/ComponentPage";
import SheetDemoPreview, { sheetDemoSides } from "@/components/sheet-demo/SheetDemoPreview";
import { useComponentBase } from "@/hooks/useComponentBase";
import { usePlayground } from "@/hooks/usePlayground";

export const Route = createFileRoute("/_docs/components/sheet")({ component: SheetPage });

function SheetPage() {
    const base = useComponentBase();
    const playground = usePlayground({
        side: { options: sheetDemoSides, initial: "right", restage: false },
    });

    return (
        <ComponentPage
            name="Sheet"
            description="Slides a panel in from an edge of the screen for details or a longer task beside the page."
            playground={playground}
        >
            <SheetDemoPreview base={base} {...playground.values} />
        </ComponentPage>
    );
}
