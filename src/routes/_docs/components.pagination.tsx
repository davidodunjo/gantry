import { paginationLayoutNames } from "@registry/styles/pagination";
import { createFileRoute } from "@tanstack/react-router";
import ComponentPage from "@/components/ComponentPage";
import PaginationDemoPreview, {
    paginationDemoShapes,
} from "@/components/pagination-demo/PaginationDemoPreview";
import { useComponentBase } from "@/hooks/useComponentBase";
import { usePlayground } from "@/hooks/usePlayground";

export const Route = createFileRoute("/_docs/components/pagination")({
    component: PaginationPage,
});

function PaginationPage() {
    const base = useComponentBase();
    const playground = usePlayground({
        layout: { options: paginationLayoutNames, initial: "default" },
        shape: { options: paginationDemoShapes, initial: "square" },
    });

    return (
        <ComponentPage
            name="Pagination"
            description="Moves between pages of results, with page numbers or a compact summary."
            playground={playground}
        >
            <PaginationDemoPreview base={base} {...playground.values} />
        </ComponentPage>
    );
}
