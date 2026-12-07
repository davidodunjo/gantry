import { messageRoleNames } from "@registry/styles/message";
import { createFileRoute } from "@tanstack/react-router";
import ComponentPage from "@/components/ComponentPage";
import MessageDemoPreview, { messageDemoMetas } from "@/components/message-demo/MessageDemoPreview";
import { useComponentBase } from "@/hooks/useComponentBase";
import { usePlayground } from "@/hooks/usePlayground";

export const Route = createFileRoute("/_docs/components/message")({ component: MessagePage });

function MessagePage() {
    const base = useComponentBase();
    const playground = usePlayground({
        role: { options: messageRoleNames, initial: "assistant" },
        meta: { options: messageDemoMetas, initial: "name and time" },
    });

    return (
        <ComponentPage
            name="Message"
            description="One row of a conversation: an avatar, a name and time, bubbles and quiet actions."
            playground={playground}
        >
            <MessageDemoPreview base={base} {...playground.values} />
        </ComponentPage>
    );
}
