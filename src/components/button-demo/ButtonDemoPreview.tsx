import { Button as BaseButton } from "@registry/bases/base/ui/button";
import { Button as UiSdkButton } from "@registry/bases/ui-sdk/ui/button";
import { Plus } from "@untitledui/icons";
import type { ComponentBase } from "@/configs/componentBases";
import type { ButtonDemo } from "@/hooks/useButtonDemo";

type ButtonDemoPreviewProps = { demo: ButtonDemo; base: ComponentBase };

function ButtonDemoPreview({ demo, base }: ButtonDemoPreviewProps) {
    const Button = base === "base" ? BaseButton : UiSdkButton;

    return (
        <Button
            variant={demo.variant}
            size={demo.buttonSize}
            loading={demo.state === "loading"}
            disabled={demo.state === "disabled"}
            aria-label={demo.isIconOnly ? "Add" : undefined}
        >
            {demo.icon === "start" && <Plus data-icon="inline-start" />}
            {demo.isIconOnly ? <Plus /> : "Continue"}
            {demo.icon === "end" && <Plus data-icon="inline-end" />}
        </Button>
    );
}

export default ButtonDemoPreview;
