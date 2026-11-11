import { createFileRoute } from "@tanstack/react-router";
import { Bookmark } from "@untitledui/icons";
import { useState } from "react";
import ToggleExamples from "@/components/component-examples/ToggleExamples";
import ComponentPlayground from "@/components/component-playground/ComponentPlayground";
import PlaygroundControl from "@/components/component-playground/PlaygroundControl";
import ComponentPage from "@/components/ComponentPage";
import { Toggle } from "@/components/ui/toggle";

const variantOptions = ["default", "outline"] as const;
const sizeOptions = ["default", "md", "lg"] as const;
const contentOptions = ["text", "icon"] as const;

const iconSizes = { default: "icon", md: "icon-md", lg: "icon-lg" } as const;

export const Route = createFileRoute("/_docs/components/toggle")({ component: TogglePage });

function TogglePage() {
    const [variant, setVariant] = useState<(typeof variantOptions)[number]>("default");
    const [size, setSize] = useState<(typeof sizeOptions)[number]>("default");
    const [content, setContent] = useState<(typeof contentOptions)[number]>("text");
    const iconOnly = content === "icon";
    const toggleSize = iconOnly ? iconSizes[size] : size;
    const variantProp = variant === "default" ? "" : ` variant="${variant}"`;
    const sizeProp = toggleSize === "default" ? "" : ` size="${toggleSize}"`;
    const childrenCode = iconOnly
        ? "<Bookmark />"
        : '<Bookmark data-icon="inline-start" />Bookmark';

    return (
        <ComponentPage
            examples={<ToggleExamples />}
            name="Toggle"
            description="Turns an option on or off with one button."
        >
            <ComponentPlayground
                code={`<Toggle aria-label="Bookmark"${variantProp}${sizeProp}>${childrenCode}</Toggle>`}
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
                            label="Content"
                            options={contentOptions}
                            value={content}
                            onChange={setContent}
                        />
                    </>
                }
            >
                <Toggle aria-label="Bookmark" variant={variant} size={toggleSize}>
                    {iconOnly ? (
                        <Bookmark />
                    ) : (
                        <>
                            <Bookmark data-icon="inline-start" />
                            Bookmark
                        </>
                    )}
                </Toggle>
            </ComponentPlayground>
        </ComponentPage>
    );
}
