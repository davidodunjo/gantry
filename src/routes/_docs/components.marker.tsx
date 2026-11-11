import { createFileRoute } from "@tanstack/react-router";
import { Calendar } from "@untitledui/icons";
import { useState } from "react";
import ComponentPlayground from "@/components/component-playground/ComponentPlayground";
import PlaygroundControl from "@/components/component-playground/PlaygroundControl";
import ComponentPage from "@/components/ComponentPage";
import { Marker, MarkerContent, MarkerIcon } from "@/components/ui/marker";

const variantOptions = ["default", "separator", "border"] as const;
const iconOptions = ["shown", "hidden"] as const;

export const Route = createFileRoute("/_docs/components/marker")({ component: MarkerPage });

function MarkerPage() {
    const [variant, setVariant] = useState<(typeof variantOptions)[number]>("separator");
    const [icon, setIcon] = useState<(typeof iconOptions)[number]>("shown");
    const variantProp = variant === "default" ? "" : ` variant="${variant}"`;
    const iconCode = icon === "shown" ? "<MarkerIcon><Calendar /></MarkerIcon>" : "";

    return (
        <ComponentPage name="Marker" description="Labels a point in a feed, such as a day.">
            <ComponentPlayground
                code={`<Marker${variantProp} className="w-80 max-w-full">${iconCode}<MarkerContent>Today</MarkerContent></Marker>`}
                controls={
                    <>
                        <PlaygroundControl
                            label="Variant"
                            options={variantOptions}
                            value={variant}
                            onChange={setVariant}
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
                <Marker variant={variant} className="w-80 max-w-full">
                    {icon === "shown" && (
                        <MarkerIcon>
                            <Calendar />
                        </MarkerIcon>
                    )}
                    <MarkerContent>Today</MarkerContent>
                </Marker>
            </ComponentPlayground>
        </ComponentPage>
    );
}
