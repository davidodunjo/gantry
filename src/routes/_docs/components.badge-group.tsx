import { createFileRoute } from "@tanstack/react-router";
import { ArrowRight } from "@untitledui/icons";
import { useState } from "react";
import BadgeGroupExamples from "@/components/component-examples/BadgeGroupExamples";
import ComponentPlayground from "@/components/component-playground/ComponentPlayground";
import PlaygroundControl from "@/components/component-playground/PlaygroundControl";
import ComponentPage from "@/components/ComponentPage";
import { BadgeGroup, BadgeGroupAddon } from "@/components/ui/badge-group";

const variantOptions = ["default", "outline", "destructive"] as const;
const sizeOptions = ["default", "md"] as const;
const addonOptions = ["leading", "trailing"] as const;
const elementOptions = ["span", "link"] as const;

export const Route = createFileRoute("/_docs/components/badge-group")({
    component: BadgeGroupPage,
});

function BadgeGroupPage() {
    const [variant, setVariant] = useState<(typeof variantOptions)[number]>("default");
    const [size, setSize] = useState<(typeof sizeOptions)[number]>("default");
    const [addon, setAddon] = useState<(typeof addonOptions)[number]>("leading");
    const [element, setElement] = useState<(typeof elementOptions)[number]>("span");
    const isLeading = addon === "leading";
    const variantProp = variant === "default" ? "" : ` variant="${variant}"`;
    const sizeProp = size === "default" ? "" : ` size="${size}"`;
    const renderProp = element === "link" ? ' render={<a href="#" />}' : "";
    const childrenCode = isLeading
        ? '<BadgeGroupAddon>New</BadgeGroupAddon>Read the changelog<ArrowRight data-icon="inline-end" />'
        : 'Read the changelog<BadgeGroupAddon>New<ArrowRight data-icon="inline-end" /></BadgeGroupAddon>';

    return (
        <ComponentPage
            examples={<BadgeGroupExamples />}
            name="Badge Group"
            description="Pairs a short label with a message."
        >
            <ComponentPlayground
                code={`<BadgeGroup${variantProp}${sizeProp}${renderProp}>${childrenCode}</BadgeGroup>`}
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
                            label="Addon"
                            options={addonOptions}
                            value={addon}
                            onChange={setAddon}
                        />
                        <PlaygroundControl
                            label="Element"
                            options={elementOptions}
                            value={element}
                            onChange={setElement}
                        />
                    </>
                }
            >
                <BadgeGroup
                    variant={variant}
                    size={size}
                    render={element === "link" ? <a href="#" /> : undefined}
                >
                    {isLeading && <BadgeGroupAddon>New</BadgeGroupAddon>}
                    Read the changelog
                    {isLeading && <ArrowRight data-icon="inline-end" />}
                    {!isLeading && (
                        <BadgeGroupAddon>
                            New
                            <ArrowRight data-icon="inline-end" />
                        </BadgeGroupAddon>
                    )}
                </BadgeGroup>
            </ComponentPlayground>
        </ComponentPage>
    );
}
