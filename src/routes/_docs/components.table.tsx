import { type TableSize, tableSizeNames } from "@registry/styles/table";
import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import ComponentPlayground from "@/components/component-playground/ComponentPlayground";
import PlaygroundControl from "@/components/component-playground/PlaygroundControl";
import ComponentPage from "@/components/ComponentPage";
import TableDemoPreview, { tableDemoSelections } from "@/components/table-demo/TableDemoPreview";
import { validateBaseSearch } from "@/configs/componentBases";

export const Route = createFileRoute("/_docs/components/table")({
    validateSearch: validateBaseSearch,
    component: TablePage,
});

function TablePage() {
    const { base = "ui-sdk" } = Route.useSearch();
    const [size, setSize] = useState<TableSize>("default");
    const [selection, setSelection] = useState<(typeof tableDemoSelections)[number]>("none");

    return (
        <ComponentPage
            name="Table"
            description="Rows and columns of data, in a card with sortable headings and selectable rows."
        >
            <ComponentPlayground
                stageKey={`${base}-${size}-${selection}`}
                controls={
                    <div className="flex flex-wrap gap-x-5 gap-y-4">
                        <PlaygroundControl
                            label="Size"
                            options={tableSizeNames}
                            value={size}
                            onChange={setSize}
                        />
                        <PlaygroundControl
                            label="Selection"
                            options={tableDemoSelections}
                            value={selection}
                            onChange={setSelection}
                        />
                    </div>
                }
            >
                <TableDemoPreview base={base} size={size} selection={selection} />
            </ComponentPlayground>
        </ComponentPage>
    );
}
