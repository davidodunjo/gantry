import { Pagination as BasePagination } from "@registry/bases/base/ui/pagination";
import { Pagination as UiSdkPagination } from "@registry/bases/ui-sdk/ui/pagination";
import type { PaginationLayout } from "@registry/styles/pagination";
import type { ComponentBase } from "@/configs/componentBases";

export const paginationDemoShapes = ["square", "round"] as const;

type PaginationDemoPreviewProps = {
    base: ComponentBase;
    layout: PaginationLayout;
    shape: (typeof paginationDemoShapes)[number];
};

function PaginationDemoPreview({ base, layout, shape }: PaginationDemoPreviewProps) {
    const Pagination = base === "base" ? BasePagination : UiSdkPagination;

    return (
        <Pagination
            className="max-w-xl"
            pageCount={10}
            defaultPage={4}
            layout={layout}
            rounded={shape === "round"}
        />
    );
}

export default PaginationDemoPreview;
