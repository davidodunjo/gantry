import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import ComponentPlayground from "@/components/component-playground/ComponentPlayground";
import PlaygroundControl from "@/components/component-playground/PlaygroundControl";
import ComponentPage from "@/components/ComponentPage";
import { Bubble, BubbleContent, BubbleGroup, BubbleReactions } from "@/components/ui/bubble";

const variantOptions = [
    "default",
    "secondary",
    "muted",
    "tinted",
    "outline",
    "ghost",
    "destructive",
] as const;
const alignOptions = ["start", "end"] as const;
const reactionOptions = ["hidden", "shown"] as const;

export const Route = createFileRoute("/_docs/components/bubble")({ component: BubblePage });

function BubblePage() {
    const [variant, setVariant] = useState<(typeof variantOptions)[number]>("secondary");
    const [align, setAlign] = useState<(typeof alignOptions)[number]>("start");
    const [reactions, setReactions] = useState<(typeof reactionOptions)[number]>("hidden");
    const bubbleProps = `${variant === "default" ? "" : ` variant="${variant}"`}${align === "start" ? "" : ` align="${align}"`}`;
    const reactionsCode = reactions === "shown" ? "<BubbleReactions>👍 2</BubbleReactions>" : "";

    return (
        <ComponentPage name="Bubble" description="Holds one message in a conversation.">
            <ComponentPlayground
                code={`<BubbleGroup className="w-96 max-w-full"><Bubble${bubbleProps}><BubbleContent>Are we still on for Friday?</BubbleContent></Bubble><Bubble${bubbleProps}><BubbleContent>I can move it if you need.</BubbleContent>${reactionsCode}</Bubble></BubbleGroup>`}
                controls={
                    <>
                        <PlaygroundControl
                            label="Variant"
                            options={variantOptions}
                            value={variant}
                            onChange={setVariant}
                        />
                        <PlaygroundControl
                            label="Align"
                            options={alignOptions}
                            value={align}
                            onChange={setAlign}
                        />
                        <PlaygroundControl
                            label="Reactions"
                            options={reactionOptions}
                            value={reactions}
                            onChange={setReactions}
                        />
                    </>
                }
            >
                <BubbleGroup className="w-96 max-w-full">
                    <Bubble variant={variant} align={align}>
                        <BubbleContent>Are we still on for Friday?</BubbleContent>
                    </Bubble>
                    <Bubble variant={variant} align={align}>
                        <BubbleContent>I can move it if you need.</BubbleContent>
                        {reactions === "shown" && <BubbleReactions>👍 2</BubbleReactions>}
                    </Bubble>
                </BubbleGroup>
            </ComponentPlayground>
        </ComponentPage>
    );
}
