import { tableSizeNames } from "@registry/styles/table";
import { createFileRoute } from "@tanstack/react-router";
import ComponentPage from "@/components/ComponentPage";
import TableDemoPreview, { tableDemoSelections } from "@/components/table-demo/TableDemoPreview";
import { useComponentBase } from "@/hooks/useComponentBase";
import { usePlayground } from "@/hooks/usePlayground";

export const Route = createFileRoute("/_docs/components/table")({ component: TablePage });

function TablePage() {
    const base = useComponentBase();
    const playground = usePlayground({
        size: { options: tableSizeNames, initial: "default" },
        selection: { options: tableDemoSelections, initial: "none" },
    });

    return (
        <ComponentPage
            name="Table"
            description="Rows and columns of data, in a card with sortable headings and selectable rows."
            playground={playground}
        >
            <TableDemoPreview base={base} {...playground.values} />
        </ComponentPage>
    );
}
