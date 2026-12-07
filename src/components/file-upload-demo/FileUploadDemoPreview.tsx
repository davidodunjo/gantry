import * as BaseFileUpload from "@registry/bases/base/ui/file-upload";
import * as UiSdkFileUpload from "@registry/bases/ui-sdk/ui/file-upload";
import { useEffect, useState } from "react";
import type { ComponentBase } from "@/configs/componentBases";
import type { disabledDemoStates } from "@/configs/demoOptions";

export const fileUploadDemoItems = ["bar", "fill"] as const;

type DemoFile = { id: number; name: string; size: number; progress: number; failed?: boolean };

const initialFiles: DemoFile[] = [
    { id: 1, name: "Tech design requirements.pdf", size: 200 * 1024, progress: 40 },
    { id: 2, name: "Dashboard prototype.fig", size: 720 * 1024, progress: 100 },
    { id: 3, name: "Brand assets.zip", size: 1.4 * 1024 * 1024, progress: 20, failed: true },
];

type FileUploadDemoPreviewProps = {
    base: ComponentBase;
    item: (typeof fileUploadDemoItems)[number];
    state: (typeof disabledDemoStates)[number];
};

function FileUploadDemoPreview({ base, item, state }: FileUploadDemoPreviewProps) {
    const { FileUpload, FileUploadDropZone, FileUploadItem, FileUploadList } =
        base === "base" ? BaseFileUpload : UiSdkFileUpload;
    const [files, setFiles] = useState(initialFiles);

    useEffect(() => {
        const timer = setInterval(() => {
            setFiles((current) =>
                current.map((file) =>
                    file.failed || file.progress >= 100
                        ? file
                        : { ...file, progress: Math.min(100, file.progress + 4) },
                ),
            );
        }, 400);

        return () => clearInterval(timer);
    }, []);

    return (
        <FileUpload className="w-full max-w-md">
            <FileUploadDropZone
                disabled={state === "disabled"}
                accept="image/*,.pdf,.zip,.fig"
                maxSize={5 * 1024 * 1024}
                hint="PDF, ZIP, FIG or images (max. 5 MB)"
                onDropFiles={(dropped) =>
                    setFiles((current) => [
                        ...dropped.map((file) => ({
                            id: Date.now() + Math.random(),
                            name: file.name,
                            size: file.size,
                            progress: 0,
                        })),
                        ...current,
                    ])
                }
            />
            <FileUploadList aria-label="Files">
                {files.map((file) => (
                    <FileUploadItem
                        key={file.id}
                        name={file.name}
                        size={file.size}
                        progress={file.progress}
                        failed={file.failed}
                        variant={item}
                        onDelete={() =>
                            setFiles((current) => current.filter(({ id }) => id !== file.id))
                        }
                        onRetry={() =>
                            setFiles((current) =>
                                current.map((entry) =>
                                    entry.id === file.id
                                        ? { ...entry, failed: false, progress: 0 }
                                        : entry,
                                ),
                            )
                        }
                    />
                ))}
            </FileUploadList>
        </FileUpload>
    );
}

export default FileUploadDemoPreview;
