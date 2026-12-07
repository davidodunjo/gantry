import { createFileRoute } from "@tanstack/react-router";
import ComponentPage from "@/components/ComponentPage";
import FileUploadTriggerDemoPreview, {
    fileUploadTriggerDemoAccepts,
    fileUploadTriggerDemoSelections,
} from "@/components/file-upload-trigger-demo/FileUploadTriggerDemoPreview";
import { useComponentBase } from "@/hooks/useComponentBase";
import { usePlayground } from "@/hooks/usePlayground";

export const Route = createFileRoute("/_docs/components/file-upload-trigger")({
    component: FileUploadTriggerPage,
});

function FileUploadTriggerPage() {
    const base = useComponentBase();
    const playground = usePlayground({
        accept: { options: fileUploadTriggerDemoAccepts, initial: "any" },
        selection: { options: fileUploadTriggerDemoSelections, initial: "one file" },
    });

    return (
        <ComponentPage
            name="File Upload Trigger"
            description="Opens the browser's file dialog when its child is pressed."
            playground={playground}
        >
            <FileUploadTriggerDemoPreview base={base} {...playground.values} />
        </ComponentPage>
    );
}
