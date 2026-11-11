import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import TabsExamples from "@/components/component-examples/TabsExamples";
import ComponentPlayground from "@/components/component-playground/ComponentPlayground";
import PlaygroundControl from "@/components/component-playground/PlaygroundControl";
import ComponentPage from "@/components/ComponentPage";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";

const variantOptions = ["default", "line"] as const;
const sizeOptions = ["default", "md"] as const;
const orientationOptions = ["horizontal", "vertical"] as const;

const tabs = [
    { value: "details", label: "My details" },
    { value: "profile", label: "Profile" },
    { value: "password", label: "Password" },
    { value: "team", label: "Team" },
    { value: "notifications", label: "Notifications", badge: "2" },
] as const;

export const Route = createFileRoute("/_docs/components/tabs")({ component: TabsPage });

function TabsPage() {
    const [variant, setVariant] = useState<(typeof variantOptions)[number]>("default");
    const [size, setSize] = useState<(typeof sizeOptions)[number]>("default");
    const [orientation, setOrientation] =
        useState<(typeof orientationOptions)[number]>("horizontal");
    const shownTabs =
        orientation === "vertical" ? tabs.filter((tab) => tab.value !== "team") : tabs;
    const orientationProp = orientation === "horizontal" ? "" : ` orientation="${orientation}"`;
    const variantProp = variant === "default" ? "" : ` variant="${variant}"`;
    const sizeProp = size === "default" ? "" : ` size="${size}"`;
    const triggersCode = shownTabs
        .map((tab) => {
            const badgeCode =
                "badge" in tab
                    ? `<Badge variant="outline" shape="square">${tab.badge}</Badge>`
                    : "";
            return `<TabsTrigger value="${tab.value}">${tab.label}${badgeCode}</TabsTrigger>`;
        })
        .join("");

    return (
        <ComponentPage
            examples={<TabsExamples />}
            name="Tabs"
            description="Switches between views of related content."
        >
            <ComponentPlayground
                code={`<Tabs defaultValue="details"${orientationProp}><TabsList${variantProp}${sizeProp}>${triggersCode}</TabsList></Tabs>`}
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
                            label="Orientation"
                            options={orientationOptions}
                            value={orientation}
                            onChange={setOrientation}
                        />
                    </>
                }
            >
                <Tabs defaultValue="details" orientation={orientation}>
                    <TabsList variant={variant} size={size}>
                        {shownTabs.map((tab) => (
                            <TabsTrigger key={tab.value} value={tab.value}>
                                {tab.label}
                                {"badge" in tab && (
                                    <Badge variant="outline" shape="square">
                                        {tab.badge}
                                    </Badge>
                                )}
                            </TabsTrigger>
                        ))}
                    </TabsList>
                </Tabs>
            </ComponentPlayground>
        </ComponentPage>
    );
}
