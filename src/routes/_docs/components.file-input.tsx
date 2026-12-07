import { fileInputSizeNames } from "@registry/styles/file-input";
import { createFileRoute } from "@tanstack/react-router";
import ComponentPage from "@/components/ComponentPage";
import FileInputDemoPreview, {
    fileInputDemoFiles,
} from "@/components/file-input-demo/FileInputDemoPreview";
import { fieldDemoStates, onOffDemoValues } from "@/configs/demoOptions";
import { useComponentBase } from "@/hooks/useComponentBase";
import { usePlayground } from "@/hooks/usePlayground";

export const Route = createFileRoute("/_docs/components/file-input")({ component: FileInputPage });

function FileInputPage() {
    const base = useComponentBase();
    const playground = usePlayground({
        size: { options: fileInputSizeNames, initial: "default" },
        state: { options: fieldDemoStates, initial: "idle", restage: false },
        files: { options: fileInputDemoFiles, initial: "one" },
        loading: { options: onOffDemoValues, initial: "off" },
    });

    return (
        <ComponentPage
            name="File Input"
            description="A field that shows the chosen file names, with a button that opens the file picker."
            playground={playground}
        >
            <FileInputDemoPreview base={base} {...playground.values} />
        </ComponentPage>
    );
}
