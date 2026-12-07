import { Button as BaseButton } from "@registry/bases/base/ui/button";
import * as BaseToast from "@registry/bases/base/ui/toast";
import { Button as UiSdkButton } from "@registry/bases/ui-sdk/ui/button";
import * as UiSdkToast from "@registry/bases/ui-sdk/ui/toast";
import type { ComponentBase } from "@/configs/componentBases";

type ToastDemoPreviewProps = { base: ComponentBase };

// shadcn's Toast API: `toast.add(...)` from anywhere, shown by one <Toaster />.
function ToastDemoPreview({ base }: ToastDemoPreviewProps) {
    const { Toaster, toast } = base === "base" ? BaseToast : UiSdkToast;
    const Button = base === "base" ? BaseButton : UiSdkButton;

    return (
        <Toaster>
            <div className="flex flex-wrap justify-center gap-3">
                <Button
                    variant="outline"
                    onClick={() =>
                        toast.add({
                            title: "Changes saved",
                            description: "Your profile is up to date.",
                            type: "success",
                        })
                    }
                >
                    Save changes
                </Button>
                <Button
                    variant="outline"
                    onClick={() =>
                        toast.add({
                            title: "This project has been unpublished",
                            description: "Removing all users has unpublished this project.",
                            type: "info",
                            actionProps: { children: "Undo action" },
                        })
                    }
                >
                    Unpublish
                </Button>
                <Button
                    variant="outline"
                    onClick={() =>
                        toast.add({
                            title: "Upload failed",
                            description: "The file is larger than 10 MB.",
                            type: "error",
                        })
                    }
                >
                    Upload
                </Button>
            </div>
        </Toaster>
    );
}

export default ToastDemoPreview;
