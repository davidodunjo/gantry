import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import SpinnerExamples from "@/components/component-examples/SpinnerExamples";
import ComponentPlayground from "@/components/component-playground/ComponentPlayground";
import PlaygroundControl from "@/components/component-playground/PlaygroundControl";
import ComponentPage from "@/components/ComponentPage";
import { Spinner } from "@/components/ui/spinner";

const variantOptions = ["default", "line"] as const;
const sizeOptions = ["16", "32", "48", "56", "64"] as const;
const labelOptions = ["no", "yes"] as const;

const sizeClasses = {
    "16": "size-4",
    "32": "size-8",
    "48": "size-12",
    "56": "size-14",
    "64": "size-16",
} as const;

export const Route = createFileRoute("/_docs/components/spinner")({ component: SpinnerPage });

function SpinnerPage() {
    const [variant, setVariant] = useState<(typeof variantOptions)[number]>("default");
    const [size, setSize] = useState<(typeof sizeOptions)[number]>("32");
    const [label, setLabel] = useState<(typeof labelOptions)[number]>("yes");
    const sizeClass = sizeClasses[size];
    const variantProp = variant === "default" ? "" : ` variant="${variant}"`;
    const spinnerCode = `<Spinner${variantProp}${sizeClass === "size-4" ? "" : ` className="${sizeClass}"`} />`;
    const code =
        label === "yes"
            ? `<div className="flex flex-col items-center gap-4">${spinnerCode}<span className="text-sm font-medium text-foreground/80">Loading...</span></div>`
            : spinnerCode;
    const spinner = <Spinner variant={variant} className={sizeClass} />;

    return (
        <ComponentPage
            examples={<SpinnerExamples />}
            name="Spinner"
            description="Shows that something is loading."
        >
            <ComponentPlayground
                code={code}
                controls={
                    <>
                        <PlaygroundControl
                            label="Variant"
                            options={variantOptions}
                            value={variant}
                            onChange={setVariant}
                        />
                        <PlaygroundControl
                            label="Size"
                            options={sizeOptions}
                            value={size}
                            onChange={setSize}
                        />
                        <PlaygroundControl
                            label="Label"
                            options={labelOptions}
                            value={label}
                            onChange={setLabel}
                        />
                    </>
                }
            >
                {label === "yes" ? (
                    <div className="flex flex-col items-center gap-4">
                        {spinner}
                        <span className="text-sm font-medium text-foreground/80">Loading...</span>
                    </div>
                ) : (
                    spinner
                )}
            </ComponentPlayground>
        </ComponentPage>
    );
}
