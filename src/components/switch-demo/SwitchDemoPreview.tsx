import { Label as BaseLabel } from "@registry/bases/base/ui/label";
import { Switch as BaseSwitch } from "@registry/bases/base/ui/switch";
import { Label as UiSdkLabel } from "@registry/bases/ui-sdk/ui/label";
import { Switch as UiSdkSwitch } from "@registry/bases/ui-sdk/ui/switch";
import type { SwitchSize } from "@registry/styles/switch";
import type { ComponentBase } from "@/configs/componentBases";
import type { FieldDemo } from "@/hooks/useFieldDemo";

export const switchDemoValues = ["off", "on"] as const;

export type SwitchDemoValue = (typeof switchDemoValues)[number];

type SwitchDemoPreviewProps = {
    demo: FieldDemo<SwitchSize>;
    value: SwitchDemoValue;
    base: ComponentBase;
};

function SwitchDemoPreview({ demo, value, base }: SwitchDemoPreviewProps) {
    const Switch = base === "base" ? BaseSwitch : UiSdkSwitch;
    const Label = base === "base" ? BaseLabel : UiSdkLabel;
    const id = `switch-demo-${base}`;

    return (
        <div className="flex items-start gap-3">
            <Switch
                key={value}
                id={id}
                size={demo.size}
                defaultChecked={value === "on"}
                disabled={demo.state === "disabled"}
                aria-invalid={demo.state === "invalid" || undefined}
            />
            <div className="flex flex-col gap-0.5">
                <Label htmlFor={id}>Weekly digest</Label>
                <p className="text-sm text-muted-foreground">A summary of your week, on Mondays.</p>
            </div>
        </div>
    );
}

export default SwitchDemoPreview;
