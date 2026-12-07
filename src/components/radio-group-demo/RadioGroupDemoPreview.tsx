import { Label as BaseLabel } from "@registry/bases/base/ui/label";
import * as BaseRadioGroup from "@registry/bases/base/ui/radio-group";
import { Label as UiSdkLabel } from "@registry/bases/ui-sdk/ui/label";
import * as UiSdkRadioGroup from "@registry/bases/ui-sdk/ui/radio-group";
import type { CheckboxSize } from "@registry/styles/checkbox";
import type { ComponentBase } from "@/configs/componentBases";
import type { FieldDemo } from "@/hooks/useFieldDemo";

const plans = [
    { value: "free", label: "Free", hint: "For personal projects." },
    { value: "pro", label: "Pro", hint: "For small teams." },
    { value: "scale", label: "Scale", hint: "For companies with many teams." },
];

type RadioGroupDemoPreviewProps = { demo: FieldDemo<CheckboxSize>; base: ComponentBase };

function RadioGroupDemoPreview({ demo, base }: RadioGroupDemoPreviewProps) {
    const { RadioGroup, RadioGroupItem } = base === "base" ? BaseRadioGroup : UiSdkRadioGroup;
    const Label = base === "base" ? BaseLabel : UiSdkLabel;

    return (
        <RadioGroup
            aria-label="Plan"
            defaultValue="pro"
            disabled={demo.state === "disabled"}
            aria-invalid={demo.state === "invalid" || undefined}
            className="w-72 max-w-full"
        >
            {plans.map((plan) => (
                <div key={plan.value} className="flex items-start gap-2">
                    <RadioGroupItem
                        id={`plan-${base}-${plan.value}`}
                        value={plan.value}
                        size={demo.size}
                        className="mt-0.5"
                        aria-invalid={demo.state === "invalid" || undefined}
                    />
                    <div className="flex flex-col gap-0.5">
                        <Label htmlFor={`plan-${base}-${plan.value}`}>{plan.label}</Label>
                        <p className="text-sm text-muted-foreground">{plan.hint}</p>
                    </div>
                </div>
            ))}
        </RadioGroup>
    );
}

export default RadioGroupDemoPreview;
