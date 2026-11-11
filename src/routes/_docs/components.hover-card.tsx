import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import HoverCardExamples from "@/components/component-examples/HoverCardExamples";
import ComponentPlayground from "@/components/component-playground/ComponentPlayground";
import PlaygroundControl from "@/components/component-playground/PlaygroundControl";
import ComponentPage from "@/components/ComponentPage";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { buttonVariants } from "@/components/ui/button";
import { HoverCard, HoverCardContent, HoverCardTrigger } from "@/components/ui/hover-card";

const sideOptions = ["top", "right", "bottom", "left"] as const;
const alignOptions = ["start", "center", "end"] as const;

export const Route = createFileRoute("/_docs/components/hover-card")({
    component: HoverCardPage,
});

function HoverCardPage() {
    const [side, setSide] = useState<(typeof sideOptions)[number]>("bottom");
    const [align, setAlign] = useState<(typeof alignOptions)[number]>("center");
    const sideProp = side === "bottom" ? "" : ` side="${side}"`;
    const alignProp = align === "center" ? "" : ` align="${align}"`;

    return (
        <ComponentPage
            name="Hover Card"
            description="Previews a link when you hover over it."
            examples={<HoverCardExamples />}
        >
            <ComponentPlayground
                code={`<HoverCard><HoverCardTrigger href="#olivia" className={buttonVariants({ variant: "link" })}>@olivia</HoverCardTrigger><HoverCardContent${sideProp}${alignProp}><div className="flex items-center gap-3"><Avatar size="lg"><AvatarFallback>OR</AvatarFallback></Avatar><div><p className="font-medium text-foreground">Olivia Rhye</p><p className="text-muted-foreground">Product Designer</p></div></div></HoverCardContent></HoverCard>`}
                controls={
                    <>
                        <PlaygroundControl
                            label="Side"
                            options={sideOptions}
                            value={side}
                            onChange={setSide}
                        />
                        <PlaygroundControl
                            label="Align"
                            options={alignOptions}
                            value={align}
                            onChange={setAlign}
                        />
                    </>
                }
            >
                <HoverCard>
                    <HoverCardTrigger
                        href="#olivia"
                        className={buttonVariants({ variant: "link" })}
                    >
                        @olivia
                    </HoverCardTrigger>
                    <HoverCardContent side={side} align={align}>
                        <div className="flex items-center gap-3">
                            <Avatar size="lg">
                                <AvatarFallback>OR</AvatarFallback>
                            </Avatar>
                            <div>
                                <p className="font-medium text-foreground">Olivia Rhye</p>
                                <p className="text-muted-foreground">Product Designer</p>
                            </div>
                        </div>
                    </HoverCardContent>
                </HoverCard>
            </ComponentPlayground>
        </ComponentPage>
    );
}
