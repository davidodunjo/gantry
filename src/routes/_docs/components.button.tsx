import { createFileRoute } from "@tanstack/react-router";
import { Plus } from "@untitledui/icons";
import { useState } from "react";
import ButtonExamples from "@/components/component-examples/ButtonExamples";
import ComponentPlayground from "@/components/component-playground/ComponentPlayground";
import PlaygroundControl from "@/components/component-playground/PlaygroundControl";
import ComponentPage from "@/components/ComponentPage";
import { Button } from "@/components/ui/button";

const variantOptions = ["default", "outline", "secondary", "ghost", "destructive", "link"] as const;
const sizeOptions = ["xs", "default", "md", "lg", "xl"] as const;
const iconOptions = ["none", "start", "end"] as const;

export const Route = createFileRoute("/_docs/components/button")({ component: ButtonPage });

function ButtonPage() {
    const [variant, setVariant] = useState<(typeof variantOptions)[number]>("default");
    const [size, setSize] = useState<(typeof sizeOptions)[number]>("default");
    const [icon, setIcon] = useState<(typeof iconOptions)[number]>("none");
    const variantProp = variant === "default" ? "" : ` variant="${variant}"`;
    const sizeProp = size === "default" ? "" : ` size="${size}"`;
    const iconStart = icon === "start" ? '<Plus data-icon="inline-start" />' : "";
    const iconEnd = icon === "end" ? '<Plus data-icon="inline-end" />' : "";

    return (
        <ComponentPage
            name="Button"
            description="Starts an action or submits a form."
            examples={<ButtonExamples />}
        >
            <ComponentPlayground
                code={`<Button${variantProp}${sizeProp}>${iconStart}Continue${iconEnd}</Button>`}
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
                            label="Icon"
                            options={iconOptions}
                            value={icon}
                            onChange={setIcon}
                        />
                    </>
                }
            >
                <Button variant={variant} size={size}>
                    {icon === "start" && <Plus data-icon="inline-start" />}
                    Continue
                    {icon === "end" && <Plus data-icon="inline-end" />}
                </Button>
            </ComponentPlayground>
        </ComponentPage>
    );
}
