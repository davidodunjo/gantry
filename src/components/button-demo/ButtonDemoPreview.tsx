import * as BaseButton from "@registry/bases/base/ui/button";
import * as UiSdkButton from "@registry/bases/ui-sdk/ui/button";
import { Plus } from "@untitledui/icons";
import type { ComponentBase } from "@/configs/componentBases";
import { type ButtonDemoValues, resolveButtonDemoSize } from "@/hooks/useButtonDemo";

type ButtonDemoPreviewProps = ButtonDemoValues & {
    base: ComponentBase;
};

function ButtonDemoPreview({ base, variant, size, icon, state }: ButtonDemoPreviewProps) {
    const { Button } = base === "base" ? BaseButton : UiSdkButton;
    const isIconOnly = icon === "only";

    return (
        <Button
            variant={variant}
            size={resolveButtonDemoSize(size, icon)}
            loading={state === "loading"}
            disabled={state === "disabled"}
            aria-label={isIconOnly ? "Add" : undefined}
        >
            {icon === "start" && <Plus data-icon="inline-start" />}
            {isIconOnly ? <Plus /> : "Continue"}
            {icon === "end" && <Plus data-icon="inline-end" />}
        </Button>
    );
}

export default ButtonDemoPreview;
