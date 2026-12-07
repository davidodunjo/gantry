import { bubbleVariantNames } from "@registry/styles/bubble";
import { createFileRoute } from "@tanstack/react-router";
import BubbleDemoPreview, { bubbleDemoContents } from "@/components/bubble-demo/BubbleDemoPreview";
import ComponentPage from "@/components/ComponentPage";
import { useComponentBase } from "@/hooks/useComponentBase";
import { usePlayground } from "@/hooks/usePlayground";

export const Route = createFileRoute("/_docs/components/bubble")({ component: BubblePage });

function BubblePage() {
    const base = useComponentBase();
    const playground = usePlayground({
        variant: { options: bubbleVariantNames, initial: "default" },
        content: { options: bubbleDemoContents, initial: "text" },
    });

    return (
        <ComponentPage
            name="Bubble"
            description="The rounded surface that holds one chat message's text."
            playground={playground}
        >
            <BubbleDemoPreview base={base} {...playground.values} />
        </ComponentPage>
    );
}
