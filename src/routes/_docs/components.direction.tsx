import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import ComponentPlayground from "@/components/component-playground/ComponentPlayground";
import PlaygroundControl from "@/components/component-playground/PlaygroundControl";
import ComponentPage from "@/components/ComponentPage";
import { Button } from "@/components/ui/button";
import { DirectionProvider } from "@/components/ui/direction";
import { Label } from "@/components/ui/label";
import { Slider } from "@/components/ui/slider";

const directionOptions = ["ltr", "rtl"] as const;

export const Route = createFileRoute("/_docs/components/direction")({
    component: DirectionPage,
});

function DirectionPage() {
    const [direction, setDirection] = useState<(typeof directionOptions)[number]>("ltr");

    return (
        <ComponentPage
            name="Direction"
            description="Tells every component inside it which way text reads."
        >
            <ComponentPlayground
                code={`<DirectionProvider direction="${direction}"><div dir="${direction}" className="grid w-72 max-w-full gap-4"><Label>Volume</Label><Slider defaultValue={60} aria-label="Volume" /><div className="flex justify-end gap-2"><Button variant="outline">Cancel</Button><Button>Save</Button></div></div></DirectionProvider>`}
                controls={
                    <PlaygroundControl
                        label="Direction"
                        options={directionOptions}
                        value={direction}
                        onChange={setDirection}
                        optionLabels={{ ltr: "Left to right", rtl: "Right to left" }}
                    />
                }
            >
                <DirectionProvider direction={direction}>
                    <div dir={direction} className="grid w-72 max-w-full gap-4">
                        <Label>Volume</Label>
                        <Slider defaultValue={60} aria-label="Volume" />
                        <div className="flex justify-end gap-2">
                            <Button variant="outline">Cancel</Button>
                            <Button>Save</Button>
                        </div>
                    </div>
                </DirectionProvider>
            </ComponentPlayground>
        </ComponentPage>
    );
}
