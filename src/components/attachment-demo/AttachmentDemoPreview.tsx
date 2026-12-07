import * as BaseAttachment from "@registry/bases/base/ui/attachment";
import * as UiSdkAttachment from "@registry/bases/ui-sdk/ui/attachment";
import type { attachmentVariantNames } from "@registry/styles/attachment";
import { File05, Image01 } from "@untitledui/icons";
import { useState } from "react";
import type { ComponentBase } from "@/configs/componentBases";

export const attachmentDemoFiles = ["document", "image", "uploading"] as const;

type AttachmentDemoPreviewProps = {
    base: ComponentBase;
    variant: (typeof attachmentVariantNames)[number];
    file: (typeof attachmentDemoFiles)[number];
};

const fileDetails = {
    document: { name: "Q3 report.pdf", meta: "2.4 MB", Icon: File05 },
    image: { name: "receipt-4021.png", meta: "340 KB", Icon: Image01 },
    uploading: { name: "export.csv", meta: "Uploading 62%", Icon: File05 },
};

function AttachmentDemoPreview({ base, variant, file }: AttachmentDemoPreviewProps) {
    const {
        Attachment,
        AttachmentContent,
        AttachmentIcon,
        AttachmentMeta,
        AttachmentName,
        AttachmentProgress,
        AttachmentRemove,
    } = base === "base" ? BaseAttachment : UiSdkAttachment;
    const [isRemoved, setIsRemoved] = useState(false);
    const { name, meta, Icon } = fileDetails[file];

    if (isRemoved) {
        return (
            <button
                type="button"
                className="text-sm text-muted-foreground underline underline-offset-4"
                onClick={() => setIsRemoved(false)}
            >
                Removed. Undo
            </button>
        );
    }

    return (
        <Attachment variant={variant}>
            <AttachmentIcon>
                <Icon />
            </AttachmentIcon>
            <AttachmentContent>
                <AttachmentName>{name}</AttachmentName>
                <AttachmentMeta>{meta}</AttachmentMeta>
            </AttachmentContent>
            <AttachmentRemove label={`Remove ${name}`} onClick={() => setIsRemoved(true)} />
            {file === "uploading" && <AttachmentProgress value={62} aria-label="Uploading" />}
        </Attachment>
    );
}

export default AttachmentDemoPreview;
