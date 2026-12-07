import { Textarea as BaseTextarea } from "@registry/bases/base/ui/textarea";
import { Textarea as UiSdkTextarea } from "@registry/bases/ui-sdk/ui/textarea";
import type { TextareaSize } from "@registry/styles/input";
import type { ComponentBase } from "@/configs/componentBases";
import type { FieldDemo } from "@/hooks/useFieldDemo";

type TextareaDemoPreviewProps = { demo: FieldDemo<TextareaSize>; base: ComponentBase };

function TextareaDemoPreview({ demo, base }: TextareaDemoPreviewProps) {
    const Textarea = base === "base" ? BaseTextarea : UiSdkTextarea;

    return (
        <Textarea
            size={demo.size}
            placeholder="Leave a comment..."
            aria-label="Comment"
            disabled={demo.state === "disabled"}
            aria-invalid={demo.state === "invalid" || undefined}
            className="w-80 max-w-full"
        />
    );
}

export default TextareaDemoPreview;
