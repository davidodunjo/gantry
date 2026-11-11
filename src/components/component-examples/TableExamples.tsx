import { Download01, Edit01, Inbox01, Plus, SearchLg, Trash01 } from "@untitledui/icons";
import ShowcaseSection from "@/components/component-examples/showcase/ShowcaseSection";
import ShowcaseTile from "@/components/component-examples/showcase/ShowcaseTile";
import ShowcaseTiles from "@/components/component-examples/showcase/ShowcaseTiles";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
    Empty,
    EmptyContent,
    EmptyDescription,
    EmptyHeader,
    EmptyMedia,
    EmptyTitle,
} from "@/components/ui/empty";
import { Input } from "@/components/ui/input";
import {
    Pagination,
    PaginationContent,
    PaginationItem,
    PaginationLink,
    PaginationNext,
    PaginationPrevious,
} from "@/components/ui/pagination";
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table";
import { sampleTeam } from "@/configs/sampleTeam";

const invoices = [
    { id: "INV-3066", date: "Jan 6, 2026", plan: "Business", amount: 79 },
    { id: "INV-3065", date: "Dec 6, 2025", plan: "Business", amount: 79 },
    { id: "INV-3064", date: "Nov 6, 2025", plan: "Starter", amount: 29 },
] as const;

function TableExamples() {
    return (
        <ShowcaseSection title="In context">
            <ShowcaseTiles columns={1}>
                <ShowcaseTile label="Team members" className="block p-3 sm:p-5">
                    <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
                        <p className="flex items-center gap-2 text-lg font-medium text-foreground">
                            Team members
                            <Badge variant="outline">{sampleTeam.length} users</Badge>
                        </p>
                        <Button size="xs">
                            <Plus data-icon="inline-start" />
                            Add member
                        </Button>
                    </div>

                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>Name</TableHead>
                                <TableHead>Status</TableHead>
                                <TableHead>Role</TableHead>
                                <TableHead>
                                    <span className="sr-only">Actions</span>
                                </TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {sampleTeam.map((member) => (
                                <TableRow key={member.name}>
                                    <TableCell>
                                        <div className="flex items-center gap-3">
                                            <Avatar size="lg">
                                                <AvatarFallback>{member.initials}</AvatarFallback>
                                            </Avatar>
                                            <div>
                                                <p className="font-medium text-foreground">
                                                    {member.name}
                                                </p>
                                                <p>{member.email}</p>
                                            </div>
                                        </div>
                                    </TableCell>
                                    <TableCell>
                                        <Badge variant="outline">{member.status}</Badge>
                                    </TableCell>
                                    <TableCell>{member.role}</TableCell>
                                    <TableCell className="text-end">
                                        <div className="flex justify-end gap-0.5">
                                            <Button
                                                variant="ghost"
                                                size="icon-xs"
                                                aria-label={`Edit ${member.name}`}
                                            >
                                                <Edit01 />
                                            </Button>
                                            <Button
                                                variant="ghost"
                                                size="icon-xs"
                                                aria-label={`Remove ${member.name}`}
                                            >
                                                <Trash01 />
                                            </Button>
                                        </div>
                                    </TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>

                    <Pagination className="mt-4">
                        <PaginationContent className="justify-between">
                            <PaginationItem>
                                <PaginationPrevious href="#previous" />
                            </PaginationItem>
                            <PaginationItem>
                                <PaginationLink href="#1" isActive>
                                    1
                                </PaginationLink>
                            </PaginationItem>
                            <PaginationItem>
                                <PaginationNext href="#next" />
                            </PaginationItem>
                        </PaginationContent>
                    </Pagination>
                </ShowcaseTile>

                <ShowcaseTile label="Billing history" className="block p-3 sm:p-5">
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>Invoice</TableHead>
                                <TableHead>Plan</TableHead>
                                <TableHead>Amount</TableHead>
                                <TableHead>
                                    <span className="sr-only">Download</span>
                                </TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {invoices.map((invoice) => (
                                <TableRow key={invoice.id}>
                                    <TableCell>
                                        <p className="font-medium text-foreground">{invoice.id}</p>
                                        <p>{invoice.date}</p>
                                    </TableCell>
                                    <TableCell>
                                        <Badge variant="outline">{invoice.plan}</Badge>
                                    </TableCell>
                                    <TableCell className="tabular-nums">
                                        ${invoice.amount}.00
                                    </TableCell>
                                    <TableCell className="text-end">
                                        <Button
                                            variant="ghost"
                                            size="icon-xs"
                                            aria-label={`Download ${invoice.id}`}
                                        >
                                            <Download01 />
                                        </Button>
                                    </TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </ShowcaseTile>

                <ShowcaseTile label="No results" className="block p-3 sm:p-5">
                    <div className="relative mb-4 max-w-64">
                        <SearchLg className="absolute start-3 top-1/2 size-4 -translate-y-1/2 text-foreground/40" />
                        <Input
                            aria-label="Search projects"
                            defaultValue="archived"
                            className="ps-9"
                        />
                    </div>

                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>Project</TableHead>
                                <TableHead>Owner</TableHead>
                                <TableHead>Updated</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            <TableRow className="hover:bg-transparent">
                                <TableCell colSpan={3} className="py-10 whitespace-normal">
                                    <Empty>
                                        <EmptyHeader>
                                            <EmptyMedia variant="icon">
                                                <Inbox01 className="size-5" />
                                            </EmptyMedia>
                                            <EmptyTitle>No projects found</EmptyTitle>
                                            <EmptyDescription>
                                                Nothing matches “archived”.
                                            </EmptyDescription>
                                        </EmptyHeader>
                                        <EmptyContent>
                                            <Button variant="outline" size="xs">
                                                Clear search
                                            </Button>
                                        </EmptyContent>
                                    </Empty>
                                </TableCell>
                            </TableRow>
                        </TableBody>
                    </Table>
                </ShowcaseTile>
            </ShowcaseTiles>
        </ShowcaseSection>
    );
}

export default TableExamples;
