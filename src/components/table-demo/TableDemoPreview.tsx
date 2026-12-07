import { Badge as BaseBadge } from "@registry/bases/base/ui/badge";
import { Checkbox as BaseCheckbox } from "@registry/bases/base/ui/checkbox";
import * as BaseTable from "@registry/bases/base/ui/table";
import { Badge as UiSdkBadge } from "@registry/bases/ui-sdk/ui/badge";
import { Checkbox as UiSdkCheckbox } from "@registry/bases/ui-sdk/ui/checkbox";
import * as UiSdkTable from "@registry/bases/ui-sdk/ui/table";
import type { TableSize } from "@registry/styles/table";
import { useState } from "react";
import type { ComponentBase } from "@/configs/componentBases";

export const tableDemoSelections = ["none", "checkbox"] as const;

type TableDemoPreviewProps = {
    base: ComponentBase;
    size: TableSize;
    selection: (typeof tableDemoSelections)[number];
};

const people = [
    {
        id: "1",
        name: "Olivia Rhye",
        status: "Active",
        role: "Product designer",
        email: "olivia@example.com",
    },
    {
        id: "2",
        name: "Phoenix Baker",
        status: "Active",
        role: "Product manager",
        email: "phoenix@example.com",
    },
    {
        id: "3",
        name: "Lana Steiner",
        status: "Away",
        role: "Frontend developer",
        email: "lana@example.com",
    },
    {
        id: "4",
        name: "Demi Wilkinson",
        status: "Active",
        role: "Backend developer",
        email: "demi@example.com",
    },
    {
        id: "5",
        name: "Candice Wu",
        status: "Offline",
        role: "Fullstack developer",
        email: "candice@example.com",
    },
];

function TableDemoPreview({ base, size, selection }: TableDemoPreviewProps) {
    const isBase = base === "base";
    const {
        Table,
        TableBody,
        TableCaption,
        TableCard,
        TableCell,
        TableHead,
        TableHeader,
        TableRow,
        TableSortButton,
    } = isBase ? BaseTable : UiSdkTable;
    const Badge = isBase ? BaseBadge : UiSdkBadge;
    const Checkbox = isBase ? BaseCheckbox : UiSdkCheckbox;
    const [descending, setDescending] = useState(false);
    const [selected, setSelected] = useState<string[]>(["2"]);
    const rows = [...people].sort((a, b) =>
        descending ? b.name.localeCompare(a.name) : a.name.localeCompare(b.name),
    );
    const withSelection = selection === "checkbox";

    return (
        <TableCard className="w-full max-w-3xl">
            <Table size={size}>
                <TableCaption className="sr-only">Team members</TableCaption>
                <TableHeader>
                    <TableRow className="after:hidden hover:bg-transparent">
                        {withSelection && (
                            <TableHead>
                                <Checkbox
                                    aria-label="Select all"
                                    checked={selected.length === people.length}
                                    onCheckedChange={(checked) =>
                                        setSelected(
                                            checked ? people.map((person) => person.id) : [],
                                        )
                                    }
                                />
                            </TableHead>
                        )}
                        <TableHead aria-sort={descending ? "descending" : "ascending"}>
                            <TableSortButton
                                direction={descending ? "descending" : "ascending"}
                                onClick={() => setDescending((current) => !current)}
                            >
                                Name
                            </TableSortButton>
                        </TableHead>
                        <TableHead>Status</TableHead>
                        <TableHead className="max-md:hidden">Role</TableHead>
                        <TableHead className="max-sm:hidden">Email</TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {rows.map((person) => (
                        <TableRow
                            key={person.id}
                            data-state={selected.includes(person.id) ? "selected" : undefined}
                        >
                            {withSelection && (
                                <TableCell>
                                    <Checkbox
                                        aria-label={`Select ${person.name}`}
                                        checked={selected.includes(person.id)}
                                        onCheckedChange={(checked) =>
                                            setSelected((current) =>
                                                checked
                                                    ? [...current, person.id]
                                                    : current.filter((id) => id !== person.id),
                                            )
                                        }
                                    />
                                </TableCell>
                            )}
                            <TableCell className="font-medium whitespace-nowrap text-foreground">
                                {person.name}
                            </TableCell>
                            <TableCell>
                                <Badge variant={person.status === "Active" ? "success" : "default"}>
                                    {person.status}
                                </Badge>
                            </TableCell>
                            <TableCell className="whitespace-nowrap max-md:hidden">
                                {person.role}
                            </TableCell>
                            <TableCell className="max-sm:hidden">{person.email}</TableCell>
                        </TableRow>
                    ))}
                </TableBody>
            </Table>
        </TableCard>
    );
}

export default TableDemoPreview;
