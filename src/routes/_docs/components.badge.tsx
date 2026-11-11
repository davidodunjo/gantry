import { createFileRoute } from "@tanstack/react-router";
import { Check } from "@untitledui/icons";
import { useState } from "react";
import BadgeExamples from "@/components/component-examples/BadgeExamples";
import ComponentPlayground from "@/components/component-playground/ComponentPlayground";
import PlaygroundControl from "@/components/component-playground/PlaygroundControl";
import ComponentPage from "@/components/ComponentPage";
import { Badge } from "@/components/ui/badge";

const variantOptions = ["default", "secondary", "outline", "destructive", "ghost", "link"] as const;
const sizeOptions = ["default", "md", "lg"] as const;
const shapeOptions = ["pill", "square"] as const;
const iconOptions = ["none", "start", "end"] as const;

export const Route = createFileRoute("/_docs/components/badge")({ component: BadgePage });

function BadgePage() {
    const [variant, setVariant] = useState<(typeof variantOptions)[number]>("default");
    const [size, setSize] = useState<(typeof sizeOptions)[number]>("default");
    const [shape, setShape] = useState<(typeof shapeOptions)[number]>("pill");
    const [icon, setIcon] = useState<(typeof iconOptions)[number]>("none");
    const variantProp = variant === "default" ? "" : ` variant="${variant}"`;
    const sizeProp = size === "default" ? "" : ` size="${size}"`;
    const shapeProp = shape === "pill" ? "" : ` shape="${shape}"`;
    const iconStart = icon === "start" ? '<Check data-icon="inline-start" />' : "";
    const iconEnd = icon === "end" ? '<Check data-icon="inline-end" />' : "";

    return (
        <ComponentPage
            examples={<BadgeExamples />}
            name="Badge"
            description="Labels a status or category."
        >
            <ComponentPlayground
                code={`<Badge${variantProp}${sizeProp}${shapeProp}>${iconStart}Active${iconEnd}</Badge>`}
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
                            label="Shape"
                            options={shapeOptions}
                            value={shape}
                            onChange={setShape}
                        />
                        <PlaygroundControl
                            label="Icon"
                            options={iconOptions}
                            value={icon}
                            onChange={setIcon}
                        />
                    </>
                }
            >
                <Badge variant={variant} size={size} shape={shape}>
                    {icon === "start" && <Check data-icon="inline-start" />}
                    Active
                    {icon === "end" && <Check data-icon="inline-end" />}
                </Badge>
            </ComponentPlayground>
        </ComponentPage>
    );
}
