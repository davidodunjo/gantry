import { createFileRoute } from "@tanstack/react-router";
import ComponentPage from "@/components/ComponentPage";
import DropdownMenuDemoPreview, {
    dropdownMenuDemoContents,
} from "@/components/dropdown-menu-demo/DropdownMenuDemoPreview";
import { useComponentBase } from "@/hooks/useComponentBase";
import { usePlayground } from "@/hooks/usePlayground";

export const Route = createFileRoute("/_docs/components/dropdown-menu")({
    component: DropdownMenuPage,
});

function DropdownMenuPage() {
    const base = useComponentBase();
    const playground = usePlayground({
        content: { options: dropdownMenuDemoContents, initial: "actions", restage: false },
    });

    return (
        <ComponentPage
            name="Dropdown Menu"
            description="Lists actions or options under a button, opened by pressing it."
            playground={playground}
        >
            <DropdownMenuDemoPreview base={base} {...playground.values} />
        </ComponentPage>
    );
}
