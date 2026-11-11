import { useState } from "react";
import ShowcaseSection from "@/components/component-examples/showcase/ShowcaseSection";
import ShowcaseTile from "@/components/component-examples/showcase/ShowcaseTile";
import ShowcaseTiles from "@/components/component-examples/showcase/ShowcaseTiles";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import {
    Pagination,
    PaginationContent,
    PaginationItem,
    PaginationNext,
    PaginationPrevious,
} from "@/components/ui/pagination";
import { sampleTeam } from "@/configs/sampleTeam";
const membersPerPage = 2;

function PaginationExamples() {
    const [memberPage, setMemberPage] = useState(1);
    const memberPageCount = Math.ceil(sampleTeam.length / membersPerPage);
    const visibleMembers = sampleTeam.slice(
        (memberPage - 1) * membersPerPage,
        memberPage * membersPerPage,
    );

    return (
        <ShowcaseSection title="In context">
            <ShowcaseTiles columns={1}>
                <ShowcaseTile label="Paged list" className="block p-3 sm:p-5">
                    <ul className="min-h-32 divide-y">
                        {visibleMembers.map((member) => (
                            <li key={member.name} className="flex items-center gap-3 py-3">
                                <Avatar size="lg">
                                    <AvatarFallback>{member.initials}</AvatarFallback>
                                </Avatar>
                                <div className="min-w-0">
                                    <p className="truncate text-sm font-medium text-foreground">
                                        {member.name}
                                    </p>
                                    <p className="truncate text-sm text-muted-foreground">
                                        {member.role}
                                    </p>
                                </div>
                            </li>
                        ))}
                    </ul>

                    <Pagination className="mt-3">
                        <PaginationContent className="justify-between">
                            <PaginationItem>
                                <PaginationPrevious
                                    href="#previous"
                                    onClick={(event) => {
                                        event.preventDefault();
                                        setMemberPage((page) => Math.max(1, page - 1));
                                    }}
                                />
                            </PaginationItem>
                            <PaginationItem>
                                <p className="text-sm text-muted-foreground tabular-nums">
                                    Page {memberPage} of {memberPageCount}
                                </p>
                            </PaginationItem>
                            <PaginationItem>
                                <PaginationNext
                                    href="#next"
                                    onClick={(event) => {
                                        event.preventDefault();
                                        setMemberPage((page) =>
                                            Math.min(memberPageCount, page + 1),
                                        );
                                    }}
                                />
                            </PaginationItem>
                        </PaginationContent>
                    </Pagination>
                </ShowcaseTile>
            </ShowcaseTiles>
        </ShowcaseSection>
    );
}

export default PaginationExamples;
