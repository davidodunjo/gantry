import { attachmentVariantNames } from "@registry/styles/attachment";
import { createFileRoute } from "@tanstack/react-router";
import AttachmentDemoPreview, {
    attachmentDemoFiles,
} from "@/components/attachment-demo/AttachmentDemoPreview";
import ComponentPage from "@/components/ComponentPage";
import { useComponentBase } from "@/hooks/useComponentBase";
import { usePlayground } from "@/hooks/usePlayground";

export const Route = createFileRoute("/_docs/components/attachment")({
    component: AttachmentPage,
});

function AttachmentPage() {
    const base = useComponentBase();
    const playground = usePlayground({
        variant: { options: attachmentVariantNames, initial: "default" },
        file: { options: attachmentDemoFiles, initial: "document" },
    });

    return (
        <ComponentPage
            name="Attachment"
            description="A file chip: a tile with an icon or picture, a name, a size and a remove action."
            playground={playground}
        >
            <AttachmentDemoPreview base={base} {...playground.values} />
        </ComponentPage>
    );
}
