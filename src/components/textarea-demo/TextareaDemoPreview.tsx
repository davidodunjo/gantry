import * as BaseTextarea from "@registry/bases/base/ui/textarea";
import * as UiSdkTextarea from "@registry/bases/ui-sdk/ui/textarea";
import type { TextareaSize } from "@registry/styles/input";
import type { ComponentBase } from "@/configs/componentBases";
import type { fieldDemoStates } from "@/configs/demoOptions";

type TextareaDemoPreviewProps = {
    base: ComponentBase;
    size: TextareaSize;
    state: (typeof fieldDemoStates)[number];
};

function TextareaDemoPreview({ base, size, state }: TextareaDemoPreviewProps) {
    const { Textarea } = base === "base" ? BaseTextarea : UiSdkTextarea;

    return (
        <Textarea
            size={size}
            placeholder="Leave a comment..."
            aria-label="Comment"
            disabled={state === "disabled"}
            aria-invalid={state === "invalid" || undefined}
            className="w-80 max-w-full"
        />
    );
}

export default TextareaDemoPreview;
