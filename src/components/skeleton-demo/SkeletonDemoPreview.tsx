import { Skeleton as BaseSkeleton } from "@registry/bases/base/ui/skeleton";
import { Skeleton as UiSdkSkeleton } from "@registry/bases/ui-sdk/ui/skeleton";
import type { ComponentBase } from "@/configs/componentBases";

export const skeletonDemoLayouts = ["profile", "card", "text"] as const;

type SkeletonDemoPreviewProps = {
    base: ComponentBase;
    layout: (typeof skeletonDemoLayouts)[number];
};

function SkeletonDemoPreview({ base, layout }: SkeletonDemoPreviewProps) {
    const Skeleton = base === "base" ? BaseSkeleton : UiSdkSkeleton;

    if (layout === "card") {
        return (
            <div className="flex w-72 max-w-full flex-col gap-3">
                <Skeleton className="aspect-video w-full rounded-xl" />
                <Skeleton className="h-4 w-3/4" />
                <Skeleton className="h-4 w-1/2" />
            </div>
        );
    }

    if (layout === "text") {
        return (
            <div className="flex w-72 max-w-full flex-col gap-2">
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-4 w-2/3" />
            </div>
        );
    }

    return (
        <div className="flex items-center gap-3">
            <Skeleton className="size-10 shrink-0 rounded-full" />
            <div className="flex flex-col gap-2">
                <Skeleton className="h-4 w-40 max-w-full" />
                <Skeleton className="h-4 w-28" />
            </div>
        </div>
    );
}

export default SkeletonDemoPreview;
