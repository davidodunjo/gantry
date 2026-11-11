import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import SkeletonExamples from "@/components/component-examples/SkeletonExamples";
import ComponentPlayground from "@/components/component-playground/ComponentPlayground";
import PlaygroundControl from "@/components/component-playground/PlaygroundControl";
import ComponentPage from "@/components/ComponentPage";
import { Skeleton } from "@/components/ui/skeleton";

const layoutOptions = ["profile", "card"] as const;

const profileCode =
    '<div className="flex items-center gap-3"><Skeleton className="size-10 rounded-full" /><div className="grid gap-2"><Skeleton className="h-4 w-40" /><Skeleton className="h-4 w-28" /></div></div>';

const cardCode =
    '<div className="grid w-64 max-w-full gap-3"><Skeleton className="h-24 w-full rounded-xl" /><Skeleton className="h-4 w-3/4" /><Skeleton className="h-4 w-1/2" /></div>';

export const Route = createFileRoute("/_docs/components/skeleton")({ component: SkeletonPage });

function SkeletonPage() {
    const [layout, setLayout] = useState<(typeof layoutOptions)[number]>("profile");

    return (
        <ComponentPage
            examples={<SkeletonExamples />}
            name="Skeleton"
            description="Holds the shape of content while it loads."
        >
            <ComponentPlayground
                code={layout === "profile" ? profileCode : cardCode}
                controls={
                    <PlaygroundControl
                        label="Layout"
                        options={layoutOptions}
                        value={layout}
                        onChange={setLayout}
                    />
                }
            >
                {layout === "profile" ? (
                    <div className="flex items-center gap-3">
                        <Skeleton className="size-10 rounded-full" />
                        <div className="grid gap-2">
                            <Skeleton className="h-4 w-40" />
                            <Skeleton className="h-4 w-28" />
                        </div>
                    </div>
                ) : (
                    <div className="grid w-64 max-w-full gap-3">
                        <Skeleton className="h-24 w-full rounded-xl" />
                        <Skeleton className="h-4 w-3/4" />
                        <Skeleton className="h-4 w-1/2" />
                    </div>
                )}
            </ComponentPlayground>
        </ComponentPage>
    );
}
