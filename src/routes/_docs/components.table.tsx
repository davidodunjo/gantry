import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import TableExamples from "@/components/component-examples/TableExamples";
import ComponentPlayground from "@/components/component-playground/ComponentPlayground";
import PlaygroundControl from "@/components/component-playground/PlaygroundControl";
import ComponentPage from "@/components/ComponentPage";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Checkbox } from "@/components/ui/checkbox";
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table";

const sizeOptions = ["default", "md"] as const;
const selectionOptions = ["no", "yes"] as const;

const members = [
    {
        name: "Olivia Rhye",
        initials: "OR",
        role: "Product Designer",
        status: "Active",
    },
    {
        name: "Phoenix Baker",
        initials: "PB",
        role: "Product Manager",
        status: "Active",
    },
    {
        name: "Lana Steiner",
        initials: "LS",
        role: "Frontend Developer",
        status: "Away",
    },
    {
        name: "Demi Wilkinson",
        initials: "DW",
        role: "Backend Developer",
        status: "Active",
    },
] as const;

export const Route = createFileRoute("/_docs/components/table")({ component: TablePage });

function TablePage() {
    const [size, setSize] = useState<(typeof sizeOptions)[number]>("default");
    const [selection, setSelection] = useState<(typeof selectionOptions)[number]>("no");
    const selectable = selection === "yes";
    const sizeProp = size === "default" ? "" : ` size="${size}"`;
    const avatarSize = size === "md" ? "lg" : "md";
    const checkHead = selectable
        ? '<TableHead><Checkbox aria-label="Select all" /></TableHead>'
        : "";
    const checkCell = selectable
        ? '<TableCell><Checkbox aria-label="Select row" /></TableCell>'
        : "";
    const rowsCode = members
        .map(
            (member) =>
                `<TableRow>${checkCell}<TableCell className="font-medium text-foreground"><div className="flex items-center gap-3"><Avatar size="${avatarSize}"><AvatarFallback>${member.initials}</AvatarFallback></Avatar>${member.name}</div></TableCell><TableCell><Badge variant="outline">${member.status}</Badge></TableCell><TableCell>${member.role}</TableCell></TableRow>`,
        )
        .join("");

    return (
        <ComponentPage
            examples={<TableExamples />}
            name="Table"
            description="Lays out rows of data in columns."
        >
            <ComponentPlayground
                tall
                code={`<Table${sizeProp} className="w-lg"><TableHeader><TableRow>${checkHead}<TableHead>Name</TableHead><TableHead>Status</TableHead><TableHead>Role</TableHead></TableRow></TableHeader><TableBody>${rowsCode}</TableBody></Table>`}
                controls={
                    <>
                        <PlaygroundControl
                            label="Size"
                            options={sizeOptions}
                            value={size}
                            onChange={setSize}
                        />
                        <PlaygroundControl
                            label="Selection"
                            options={selectionOptions}
                            value={selection}
                            onChange={setSelection}
                        />
                    </>
                }
            >
                <Table size={size} className="w-lg">
                    <TableHeader>
                        <TableRow>
                            {selectable && (
                                <TableHead>
                                    <Checkbox aria-label="Select all" />
                                </TableHead>
                            )}
                            <TableHead>Name</TableHead>
                            <TableHead>Status</TableHead>
                            <TableHead>Role</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {members.map((member) => (
                            <TableRow key={member.name}>
                                {selectable && (
                                    <TableCell>
                                        <Checkbox aria-label="Select row" />
                                    </TableCell>
                                )}
                                <TableCell className="font-medium text-foreground">
                                    <div className="flex items-center gap-3">
                                        <Avatar size={avatarSize}>
                                            <AvatarFallback>{member.initials}</AvatarFallback>
                                        </Avatar>
                                        {member.name}
                                    </div>
                                </TableCell>
                                <TableCell>
                                    <Badge variant="outline">{member.status}</Badge>
                                </TableCell>
                                <TableCell>{member.role}</TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </ComponentPlayground>
        </ComponentPage>
    );
}
