import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import SeparatorExamples from "@/components/component-examples/SeparatorExamples";
import ComponentPlayground from "@/components/component-playground/ComponentPlayground";
import PlaygroundControl from "@/components/component-playground/PlaygroundControl";
import ComponentPage from "@/components/ComponentPage";
import { Separator } from "@/components/ui/separator";

const orientationOptions = ["horizontal", "vertical"] as const;

const horizontalCode =
    '<div className="w-64 max-w-full"><p className="font-medium text-foreground">Gantry</p><p className="text-muted-foreground">Untitled UI on shadcn APIs.</p><Separator className="my-4" /><p className="text-muted-foreground">Base UI, Tailwind and Motion.</p></div>';

const verticalCode =
    '<div className="flex h-5 items-center gap-4 text-foreground/80"><span>Docs</span><Separator orientation="vertical" /><span>Source</span><Separator orientation="vertical" /><span>Changelog</span></div>';

export const Route = createFileRoute("/_docs/components/separator")({
    component: SeparatorPage,
});

function SeparatorPage() {
    const [orientation, setOrientation] =
        useState<(typeof orientationOptions)[number]>("horizontal");

    return (
        <ComponentPage
            examples={<SeparatorExamples />}
            name="Separator"
            description="Divides content with a thin line."
        >
            <ComponentPlayground
                code={orientation === "horizontal" ? horizontalCode : verticalCode}
                controls={
                    <PlaygroundControl
                        label="Orientation"
                        options={orientationOptions}
                        value={orientation}
                        onChange={setOrientation}
                    />
                }
            >
                {orientation === "horizontal" ? (
                    <div className="w-64 max-w-full text-sm">
                        <p className="font-medium text-foreground">Gantry</p>
                        <p className="text-muted-foreground">Untitled UI on shadcn APIs.</p>
                        <Separator className="my-4" />
                        <p className="text-muted-foreground">Base UI, Tailwind and Motion.</p>
                    </div>
                ) : (
                    <div className="flex h-5 items-center gap-4 text-sm text-foreground/80">
                        <span>Docs</span>
                        <Separator orientation="vertical" />
                        <span>Source</span>
                        <Separator orientation="vertical" />
                        <span>Changelog</span>
                    </div>
                )}
            </ComponentPlayground>
        </ComponentPage>
    );
}
