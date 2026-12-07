import { createFileRoute } from "@tanstack/react-router";
import ComponentPlayground from "@/components/component-playground/ComponentPlayground";
import ComponentPage from "@/components/ComponentPage";
import DropdownMenuDemoControls from "@/components/dropdown-menu-demo/DropdownMenuDemoControls";
import DropdownMenuDemoPreview from "@/components/dropdown-menu-demo/DropdownMenuDemoPreview";
import { validateBaseSearch } from "@/configs/componentBases";
import { useDropdownMenuDemo } from "@/hooks/useDropdownMenuDemo";

export const Route = createFileRoute("/_docs/components/dropdown-menu")({
    validateSearch: validateBaseSearch,
    component: DropdownMenuPage,
});

function DropdownMenuPage() {
    const { base = "ui-sdk" } = Route.useSearch();
    const demo = useDropdownMenuDemo();

    return (
        <ComponentPage
            name="Dropdown Menu"
            description="Lists actions or options under a button, opened by pressing it."
        >
            <ComponentPlayground
                stageKey={base}
                controls={<DropdownMenuDemoControls demo={demo} />}
            >
                <DropdownMenuDemoPreview demo={demo} base={base} />
            </ComponentPlayground>
        </ComponentPage>
    );
}
