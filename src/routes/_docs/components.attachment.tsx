import { attachmentVariantNames } from "@registry/styles/attachment";
import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import AttachmentDemoPreview, {
    attachmentDemoKinds,
} from "@/components/attachment-demo/AttachmentDemoPreview";
import ComponentPlayground from "@/components/component-playground/ComponentPlayground";
import PlaygroundControl from "@/components/component-playground/PlaygroundControl";
import ComponentPage from "@/components/ComponentPage";
import { validateBaseSearch } from "@/configs/componentBases";

export const Route = createFileRoute("/_docs/components/attachment")({
    validateSearch: validateBaseSearch,
    component: AttachmentPage,
});

function AttachmentPage() {
    const { base = "ui-sdk" } = Route.useSearch();
    const [variant, setVariant] = useState<(typeof attachmentVariantNames)[number]>("default");
    const [kind, setKind] = useState<(typeof attachmentDemoKinds)[number]>("document");

    return (
        <ComponentPage
            name="Attachment"
            description="A file chip: a tile with an icon or picture, a name, a size and a remove action."
        >
            <ComponentPlayground
                stageKey={`${base}-${variant}-${kind}`}
                controls={
                    <div className="flex flex-wrap gap-x-5 gap-y-4">
                        <PlaygroundControl
                            label="Variant"
                            options={attachmentVariantNames}
                            value={variant}
                            onChange={setVariant}
                        />
                        <PlaygroundControl
                            label="File"
                            options={attachmentDemoKinds}
                            value={kind}
                            onChange={setKind}
                        />
                    </div>
                }
            >
                <AttachmentDemoPreview base={base} variant={variant} kind={kind} />
            </ComponentPlayground>
        </ComponentPage>
    );
}
