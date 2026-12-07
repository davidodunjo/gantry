import { createFileRoute } from "@tanstack/react-router";
import AccordionDemoPreview, {
    accordionDemoSelections,
} from "@/components/accordion-demo/AccordionDemoPreview";
import ComponentPage from "@/components/ComponentPage";
import { disabledDemoStates } from "@/configs/demoOptions";
import { useComponentBase } from "@/hooks/useComponentBase";
import { usePlayground } from "@/hooks/usePlayground";

export const Route = createFileRoute("/_docs/components/accordion")({ component: AccordionPage });

function AccordionPage() {
    const base = useComponentBase();
    const playground = usePlayground({
        selection: { options: accordionDemoSelections, initial: "single" },
        state: { options: disabledDemoStates, initial: "idle", restage: false },
    });

    return (
        <ComponentPage
            name="Accordion"
            description="Shows and hides sections of content from their headings."
            playground={playground}
        >
            <AccordionDemoPreview base={base} {...playground.values} />
        </ComponentPage>
    );
}
