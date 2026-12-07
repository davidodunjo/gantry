import { createFileRoute } from "@tanstack/react-router";
import ComponentPage from "@/components/ComponentPage";
import MessageScrollerDemoPreview, {
    messageScrollerDemoLengths,
} from "@/components/message-scroller-demo/MessageScrollerDemoPreview";
import { useComponentBase } from "@/hooks/useComponentBase";
import { usePlayground } from "@/hooks/usePlayground";

export const Route = createFileRoute("/_docs/components/message-scroller")({
    component: MessageScrollerPage,
});

function MessageScrollerPage() {
    const base = useComponentBase();
    const playground = usePlayground({
        length: { options: messageScrollerDemoLengths, initial: "long" },
    });

    return (
        <ComponentPage
            name="Message Scroller"
            description="A conversation viewport that follows new messages and shows a jump button once you scroll up."
            playground={playground}
        >
            <MessageScrollerDemoPreview base={base} {...playground.values} />
        </ComponentPage>
    );
}
