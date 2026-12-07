import * as BaseCheckbox from "@registry/bases/base/ui/checkbox";
import * as BaseLabel from "@registry/bases/base/ui/label";
import * as UiSdkCheckbox from "@registry/bases/ui-sdk/ui/checkbox";
import * as UiSdkLabel from "@registry/bases/ui-sdk/ui/label";
import type { CheckboxSize } from "@registry/styles/checkbox";
import type { ComponentBase } from "@/configs/componentBases";
import type { fieldDemoStates } from "@/configs/demoOptions";

export const checkboxDemoValues = ["unchecked", "checked", "mixed"] as const;

type CheckboxDemoPreviewProps = {
    base: ComponentBase;
    size: CheckboxSize;
    state: (typeof fieldDemoStates)[number];
    value: (typeof checkboxDemoValues)[number];
};

function CheckboxDemoPreview({ base, size, state, value }: CheckboxDemoPreviewProps) {
    const isBase = base === "base";
    const { Checkbox } = isBase ? BaseCheckbox : UiSdkCheckbox;
    const { Label } = isBase ? BaseLabel : UiSdkLabel;
    const id = `checkbox-demo-${base}`;

    return (
        <div className="flex items-start gap-2">
            <Checkbox
                id={id}
                size={size}
                className="mt-0.5"
                defaultChecked={value === "checked"}
                indeterminate={value === "mixed"}
                disabled={state === "disabled"}
                aria-invalid={state === "invalid" || undefined}
            />
            <div className="flex flex-col gap-0.5">
                <Label htmlFor={id}>Remember me</Label>
                <p className="text-sm text-muted-foreground">Save my details for next time.</p>
            </div>
        </div>
    );
}

export default CheckboxDemoPreview;
