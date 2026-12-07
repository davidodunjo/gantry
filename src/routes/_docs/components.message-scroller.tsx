import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import ComponentPlayground from "@/components/component-playground/ComponentPlayground";
import PlaygroundControl from "@/components/component-playground/PlaygroundControl";
import ComponentPage from "@/components/ComponentPage";
import MessageScrollerDemoPreview, {
    messageScrollerDemoLengths,
} from "@/components/message-scroller-demo/MessageScrollerDemoPreview";
import { validateBaseSearch } from "@/configs/componentBases";

export const Route = createFileRoute("/_docs/components/message-scroller")({
    validateSearch: validateBaseSearch,
    component: MessageScrollerPage,
});

function MessageScrollerPage() {
    const { base = "ui-sdk" } = Route.useSearch();
    const [length, setLength] = useState<(typeof messageScrollerDemoLengths)[number]>("long");

    return (
        <ComponentPage
            name="Message Scroller"
            description="A conversation viewport that follows new messages and shows a jump button once you scroll up."
        >
            <ComponentPlayground
                stageKey={`${base}-${length}`}
                controls={
                    <div className="flex flex-wrap gap-x-5 gap-y-4">
                        <PlaygroundControl
                            label="Length"
                            options={messageScrollerDemoLengths}
                            value={length}
                            onChange={setLength}
                        />
                    </div>
                }
            >
                <MessageScrollerDemoPreview base={base} length={length} />
            </ComponentPlayground>
        </ComponentPage>
    );
}
