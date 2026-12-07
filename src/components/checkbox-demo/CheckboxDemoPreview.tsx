import { Checkbox as BaseCheckbox } from "@registry/bases/base/ui/checkbox";
import { Label as BaseLabel } from "@registry/bases/base/ui/label";
import { Checkbox as UiSdkCheckbox } from "@registry/bases/ui-sdk/ui/checkbox";
import { Label as UiSdkLabel } from "@registry/bases/ui-sdk/ui/label";
import type { CheckboxSize } from "@registry/styles/checkbox";
import type { ComponentBase } from "@/configs/componentBases";
import type { FieldDemo } from "@/hooks/useFieldDemo";

export const checkboxDemoValues = ["unchecked", "checked", "mixed"] as const;

export type CheckboxDemoValue = (typeof checkboxDemoValues)[number];

type CheckboxDemoPreviewProps = {
    demo: FieldDemo<CheckboxSize>;
    value: CheckboxDemoValue;
    base: ComponentBase;
};

function CheckboxDemoPreview({ demo, value, base }: CheckboxDemoPreviewProps) {
    const Checkbox = base === "base" ? BaseCheckbox : UiSdkCheckbox;
    const Label = base === "base" ? BaseLabel : UiSdkLabel;
    const id = `checkbox-demo-${base}`;

    return (
        <div className="flex items-start gap-2">
            <Checkbox
                key={value}
                id={id}
                size={demo.size}
                className="mt-0.5"
                defaultChecked={value === "checked"}
                indeterminate={value === "mixed"}
                disabled={demo.state === "disabled"}
                aria-invalid={demo.state === "invalid" || undefined}
            />
            <div className="flex flex-col gap-0.5">
                <Label htmlFor={id}>Remember me</Label>
                <p className="text-sm text-muted-foreground">Save my details for next time.</p>
            </div>
        </div>
    );
}

export default CheckboxDemoPreview;
