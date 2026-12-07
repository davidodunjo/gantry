import { Button as BaseButton } from "@registry/bases/base/ui/button";
import * as BaseSonner from "@registry/bases/base/ui/sonner";
import { Button as UiSdkButton } from "@registry/bases/ui-sdk/ui/button";
import * as UiSdkSonner from "@registry/bases/ui-sdk/ui/sonner";
import type { ComponentBase } from "@/configs/componentBases";

type SonnerDemoPreviewProps = { base: ComponentBase };

const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

// Sonner's API: `toast("...")` and its typed and promise forms, shown by one <Toaster />.
function SonnerDemoPreview({ base }: SonnerDemoPreviewProps) {
    const { Toaster, toast } = base === "base" ? BaseSonner : UiSdkSonner;
    const Button = base === "base" ? BaseButton : UiSdkButton;

    return (
        <>
            <div className="flex flex-wrap justify-center gap-3">
                <Button
                    variant="outline"
                    onClick={() =>
                        toast("Event created", {
                            description: "Friday, June 12 at 10:00 AM",
                            action: { label: "Undo" },
                        })
                    }
                >
                    Create event
                </Button>
                <Button
                    variant="outline"
                    onClick={() =>
                        toast.promise(wait(2000), {
                            loading: "Publishing…",
                            success: "Post published",
                            error: "Couldn't publish the post",
                        })
                    }
                >
                    Publish
                </Button>
            </div>
            <Toaster />
        </>
    );
}

export default SonnerDemoPreview;
