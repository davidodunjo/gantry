import { createFileRoute } from "@tanstack/react-router";
import ComponentPage from "@/components/ComponentPage";
import FileUploadDemoPreview, {
    fileUploadDemoItems,
} from "@/components/file-upload-demo/FileUploadDemoPreview";
import { disabledDemoStates } from "@/configs/demoOptions";
import { useComponentBase } from "@/hooks/useComponentBase";
import { usePlayground } from "@/hooks/usePlayground";

export const Route = createFileRoute("/_docs/components/file-upload")({
    component: FileUploadPage,
});

function FileUploadPage() {
    const base = useComponentBase();
    const playground = usePlayground({
        item: { options: fileUploadDemoItems, initial: "bar" },
        state: { options: disabledDemoStates, initial: "idle" },
    });

    return (
        <ComponentPage
            name="File Upload"
            description="A drop zone that takes files by drag or click, and a list that shows each one's progress."
            playground={playground}
        >
            <FileUploadDemoPreview base={base} {...playground.values} />
        </ComponentPage>
    );
}
