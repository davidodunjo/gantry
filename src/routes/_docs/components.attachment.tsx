import { createFileRoute } from "@tanstack/react-router";
import { FileIcon } from "@untitledui/file-icons";
import { XClose } from "@untitledui/icons";
import { useState } from "react";
import ComponentPlayground from "@/components/component-playground/ComponentPlayground";
import PlaygroundControl from "@/components/component-playground/PlaygroundControl";
import ComponentPage from "@/components/ComponentPage";
import {
    Attachment,
    AttachmentAction,
    AttachmentActions,
    AttachmentContent,
    AttachmentDescription,
    AttachmentMedia,
    AttachmentTitle,
} from "@/components/ui/attachment";

const stateOptions = ["done", "uploading", "error", "idle"] as const;
const sizeOptions = ["default", "md", "lg"] as const;
const orientationOptions = ["horizontal", "vertical"] as const;

const descriptionByState = {
    done: "2.4 MB",
    uploading: "Uploading, 42%",
    error: "Upload failed",
    idle: "Waiting to upload",
} as const;

export const Route = createFileRoute("/_docs/components/attachment")({
    component: AttachmentPage,
});

function AttachmentPage() {
    const [state, setState] = useState<(typeof stateOptions)[number]>("done");
    const [size, setSize] = useState<(typeof sizeOptions)[number]>("lg");
    const [orientation, setOrientation] =
        useState<(typeof orientationOptions)[number]>("horizontal");
    const description = descriptionByState[state];
    const attachmentProps = `${state === "done" ? "" : ` state="${state}"`}${size === "default" ? "" : ` size="${size}"`}${orientation === "horizontal" ? "" : ` orientation="${orientation}"`}`;

    return (
        <ComponentPage name="Attachment" description="Shows a file that is attached or on its way.">
            <ComponentPlayground
                tall
                code={`<Attachment${attachmentProps}><AttachmentMedia><FileIcon type="pdf" variant="gray" className="dark:hidden" /><FileIcon type="pdf" variant="gray" theme="dark" className="not-dark:hidden" /></AttachmentMedia><AttachmentContent><AttachmentTitle>Q3 report.pdf</AttachmentTitle><AttachmentDescription>${description}</AttachmentDescription></AttachmentContent><AttachmentActions><AttachmentAction aria-label="Remove"><XClose /></AttachmentAction></AttachmentActions></Attachment>`}
                controls={
                    <>
                        <PlaygroundControl
                            label="State"
                            options={stateOptions}
                            value={state}
                            onChange={setState}
                        />
                        <PlaygroundControl
                            label="Size"
                            options={sizeOptions}
                            value={size}
                            onChange={setSize}
                        />
                        <PlaygroundControl
                            label="Orientation"
                            options={orientationOptions}
                            value={orientation}
                            onChange={setOrientation}
                        />
                    </>
                }
            >
                <Attachment state={state} size={size} orientation={orientation}>
                    <AttachmentMedia>
                        <FileIcon type="pdf" variant="gray" className="dark:hidden" />
                        <FileIcon
                            type="pdf"
                            variant="gray"
                            theme="dark"
                            className="not-dark:hidden"
                        />
                    </AttachmentMedia>
                    <AttachmentContent>
                        <AttachmentTitle>Q3 report.pdf</AttachmentTitle>
                        <AttachmentDescription>{description}</AttachmentDescription>
                    </AttachmentContent>
                    <AttachmentActions>
                        <AttachmentAction aria-label="Remove">
                            <XClose />
                        </AttachmentAction>
                    </AttachmentActions>
                </Attachment>
            </ComponentPlayground>
        </ComponentPage>
    );
}
