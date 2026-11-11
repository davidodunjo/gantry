import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import PaginationExamples from "@/components/component-examples/PaginationExamples";
import ComponentPlayground from "@/components/component-playground/ComponentPlayground";
import PlaygroundControl from "@/components/component-playground/PlaygroundControl";
import ComponentPage from "@/components/ComponentPage";
import {
    Pagination,
    PaginationContent,
    PaginationEllipsis,
    PaginationItem,
    PaginationLink,
    PaginationNext,
    PaginationPrevious,
} from "@/components/ui/pagination";

const shapeOptions = ["square", "round"] as const;
const totalPages = 10;

function visiblePages(page: number): (number | "ellipsis-start" | "ellipsis-end")[] {
    if (page <= 4) return [1, 2, 3, 4, 5, "ellipsis-end", totalPages];
    if (page >= totalPages - 3) {
        return [1, "ellipsis-start", 6, 7, 8, 9, totalPages];
    }
    return [1, "ellipsis-start", page - 1, page, page + 1, "ellipsis-end", totalPages];
}

export const Route = createFileRoute("/_docs/components/pagination")({
    component: PaginationPage,
});

function PaginationPage() {
    const [shape, setShape] = useState<(typeof shapeOptions)[number]>("square");
    const [page, setPage] = useState(1);
    const pages = visiblePages(page);
    const shapeProp = shape === "square" ? "" : ` shape="${shape}"`;
    const itemsCode = pages
        .map((item) =>
            typeof item === "number"
                ? `<PaginationItem><PaginationLink href="#"${shapeProp}${item === page ? " isActive" : ""}>${item}</PaginationLink></PaginationItem>`
                : "<PaginationItem><PaginationEllipsis /></PaginationItem>",
        )
        .join("");
    const goTo = (next: number) => (event: React.MouseEvent) => {
        event.preventDefault();
        setPage(Math.min(totalPages, Math.max(1, next)));
    };

    return (
        <ComponentPage
            examples={<PaginationExamples />}
            name="Pagination"
            description="Moves between pages of results."
        >
            <ComponentPlayground
                stageKey="pagination"
                code={`<Pagination className="w-full"><PaginationContent><PaginationItem><PaginationPrevious href="#" /></PaginationItem>${itemsCode}<PaginationItem><PaginationNext href="#" /></PaginationItem></PaginationContent></Pagination>`}
                controls={
                    <PlaygroundControl
                        label="Shape"
                        options={shapeOptions}
                        value={shape}
                        onChange={setShape}
                    />
                }
            >
                <Pagination className="w-full">
                    <PaginationContent>
                        <PaginationItem>
                            <PaginationPrevious href="#" onClick={goTo(page - 1)} />
                        </PaginationItem>
                        {pages.map((item) => (
                            <PaginationItem key={item}>
                                {typeof item === "number" ? (
                                    <PaginationLink
                                        href="#"
                                        shape={shape}
                                        isActive={item === page}
                                        onClick={goTo(item)}
                                    >
                                        {item}
                                    </PaginationLink>
                                ) : (
                                    <PaginationEllipsis />
                                )}
                            </PaginationItem>
                        ))}
                        <PaginationItem>
                            <PaginationNext href="#" onClick={goTo(page + 1)} />
                        </PaginationItem>
                    </PaginationContent>
                </Pagination>
            </ComponentPlayground>
        </ComponentPage>
    );
}
