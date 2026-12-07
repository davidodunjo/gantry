import * as BaseLabel from "@registry/bases/base/ui/label";
import * as BaseSwitch from "@registry/bases/base/ui/switch";
import * as UiSdkLabel from "@registry/bases/ui-sdk/ui/label";
import * as UiSdkSwitch from "@registry/bases/ui-sdk/ui/switch";
import type { SwitchSize } from "@registry/styles/switch";
import type { ComponentBase } from "@/configs/componentBases";
import type { fieldDemoStates, onOffDemoValues } from "@/configs/demoOptions";

type SwitchDemoPreviewProps = {
    base: ComponentBase;
    size: SwitchSize;
    state: (typeof fieldDemoStates)[number];
    value: (typeof onOffDemoValues)[number];
};

function SwitchDemoPreview({ base, size, state, value }: SwitchDemoPreviewProps) {
    const { Switch } = base === "base" ? BaseSwitch : UiSdkSwitch;
    const { Label } = base === "base" ? BaseLabel : UiSdkLabel;
    const id = `switch-demo-${base}`;

    return (
        <div className="flex items-start gap-3">
            <Switch
                id={id}
                size={size}
                defaultChecked={value === "on"}
                disabled={state === "disabled"}
                aria-invalid={state === "invalid" || undefined}
            />
            <div className="flex flex-col gap-0.5">
                <Label htmlFor={id}>Weekly digest</Label>
                <p className="text-sm text-muted-foreground">A summary of your week, on Mondays.</p>
            </div>
        </div>
    );
}

export default SwitchDemoPreview;
