import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import PopoverExamples from "@/components/component-examples/PopoverExamples";
import ComponentPlayground from "@/components/component-playground/ComponentPlayground";
import PlaygroundControl from "@/components/component-playground/PlaygroundControl";
import ComponentPage from "@/components/ComponentPage";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
    Popover,
    PopoverContent,
    PopoverDescription,
    PopoverHeader,
    PopoverTitle,
    PopoverTrigger,
} from "@/components/ui/popover";

const alignOptions = ["center", "start", "end"] as const;

const bodyCode =
    '<PopoverHeader><PopoverTitle>Dimensions</PopoverTitle><PopoverDescription>Set the size of the layer.</PopoverDescription></PopoverHeader><div className="grid grid-cols-2 gap-3"><div className="grid gap-1.5"><Label htmlFor="width">Width</Label><Input id="width" defaultValue="320px" /></div><div className="grid gap-1.5"><Label htmlFor="height">Height</Label><Input id="height" defaultValue="240px" /></div></div>';

export const Route = createFileRoute("/_docs/components/popover")({ component: PopoverPage });

function PopoverPage() {
    const [align, setAlign] = useState<(typeof alignOptions)[number]>("center");
    const alignProp = align === "center" ? "" : ` align="${align}"`;

    return (
        <ComponentPage
            examples={<PopoverExamples />}
            name="Popover"
            description="Shows rich content in a panel beside a trigger."
        >
            <ComponentPlayground
                code={`<Popover><PopoverTrigger render={<Button variant="outline" />}>Dimensions</PopoverTrigger><PopoverContent${alignProp}>${bodyCode}</PopoverContent></Popover>`}
                controls={
                    <PlaygroundControl
                        label="Align"
                        options={alignOptions}
                        value={align}
                        onChange={setAlign}
                    />
                }
            >
                <Popover>
                    <PopoverTrigger render={<Button variant="outline" />}>
                        Dimensions
                    </PopoverTrigger>
                    <PopoverContent align={align}>
                        <PopoverHeader>
                            <PopoverTitle>Dimensions</PopoverTitle>
                            <PopoverDescription>Set the size of the layer.</PopoverDescription>
                        </PopoverHeader>
                        <div className="grid grid-cols-2 gap-3">
                            <div className="grid gap-1.5">
                                <Label htmlFor="width">Width</Label>
                                <Input id="width" defaultValue="320px" />
                            </div>
                            <div className="grid gap-1.5">
                                <Label htmlFor="height">Height</Label>
                                <Input id="height" defaultValue="240px" />
                            </div>
                        </div>
                    </PopoverContent>
                </Popover>
            </ComponentPlayground>
        </ComponentPage>
    );
}
