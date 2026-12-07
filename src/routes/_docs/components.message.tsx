import { messageRoleNames } from "@registry/styles/message";
import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import ComponentPlayground from "@/components/component-playground/ComponentPlayground";
import PlaygroundControl from "@/components/component-playground/PlaygroundControl";
import ComponentPage from "@/components/ComponentPage";
import MessageDemoPreview, { messageDemoMetas } from "@/components/message-demo/MessageDemoPreview";
import { validateBaseSearch } from "@/configs/componentBases";

export const Route = createFileRoute("/_docs/components/message")({
    validateSearch: validateBaseSearch,
    component: MessagePage,
});

function MessagePage() {
    const { base = "ui-sdk" } = Route.useSearch();
    const [role, setRole] = useState<(typeof messageRoleNames)[number]>("assistant");
    const [meta, setMeta] = useState<(typeof messageDemoMetas)[number]>("name and time");

    return (
        <ComponentPage
            name="Message"
            description="One row of a conversation: an avatar, a name and time, bubbles and quiet actions."
        >
            <ComponentPlayground
                stageKey={`${base}-${role}-${meta}`}
                controls={
                    <div className="flex flex-wrap gap-x-5 gap-y-4">
                        <PlaygroundControl
                            label="Role"
                            options={messageRoleNames}
                            value={role}
                            onChange={setRole}
                        />
                        <PlaygroundControl
                            label="Meta"
                            options={messageDemoMetas}
                            value={meta}
                            onChange={setMeta}
                        />
                    </div>
                }
            >
                <MessageDemoPreview base={base} role={role} meta={meta} />
            </ComponentPlayground>
        </ComponentPage>
    );
}
