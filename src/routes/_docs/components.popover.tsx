import { createFileRoute } from "@tanstack/react-router";
import ComponentPlayground from "@/components/component-playground/ComponentPlayground";
import ComponentPage from "@/components/ComponentPage";
import PopoverDemoControls from "@/components/popover-demo/PopoverDemoControls";
import PopoverDemoPreview from "@/components/popover-demo/PopoverDemoPreview";
import { validateBaseSearch } from "@/configs/componentBases";
import { usePopoverDemo } from "@/hooks/usePopoverDemo";

export const Route = createFileRoute("/_docs/components/popover")({
    validateSearch: validateBaseSearch,
    component: PopoverPage,
});

function PopoverPage() {
    const { base = "ui-sdk" } = Route.useSearch();
    const demo = usePopoverDemo();

    return (
        <ComponentPage
            name="Popover"
            description="Shows rich content in a floating panel next to the control that opened it."
        >
            <ComponentPlayground stageKey={base} controls={<PopoverDemoControls demo={demo} />}>
                <PopoverDemoPreview demo={demo} base={base} />
            </ComponentPlayground>
        </ComponentPage>
    );
}
