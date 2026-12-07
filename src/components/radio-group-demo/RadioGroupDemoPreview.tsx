import * as BaseLabel from "@registry/bases/base/ui/label";
import * as BaseRadioGroup from "@registry/bases/base/ui/radio-group";
import * as UiSdkLabel from "@registry/bases/ui-sdk/ui/label";
import * as UiSdkRadioGroup from "@registry/bases/ui-sdk/ui/radio-group";
import type { CheckboxSize } from "@registry/styles/checkbox";
import type { ComponentBase } from "@/configs/componentBases";
import type { fieldDemoStates } from "@/configs/demoOptions";

const plans = [
    { value: "free", label: "Free", hint: "For personal projects." },
    { value: "pro", label: "Pro", hint: "For small teams." },
    { value: "scale", label: "Scale", hint: "For companies with many teams." },
];

type RadioGroupDemoPreviewProps = {
    base: ComponentBase;
    size: CheckboxSize;
    state: (typeof fieldDemoStates)[number];
};

function RadioGroupDemoPreview({ base, size, state }: RadioGroupDemoPreviewProps) {
    const { RadioGroup, RadioGroupItem } = base === "base" ? BaseRadioGroup : UiSdkRadioGroup;
    const { Label } = base === "base" ? BaseLabel : UiSdkLabel;
    const isInvalid = state === "invalid" || undefined;

    return (
        <RadioGroup
            aria-label="Plan"
            defaultValue="pro"
            disabled={state === "disabled"}
            aria-invalid={isInvalid}
            className="w-72 max-w-full"
        >
            {plans.map((plan) => {
                const itemId = `plan-${base}-${plan.value}`;

                return (
                    <div key={plan.value} className="flex items-start gap-2">
                        <RadioGroupItem
                            id={itemId}
                            value={plan.value}
                            size={size}
                            className="mt-0.5"
                            aria-invalid={isInvalid}
                        />
                        <div className="flex flex-col gap-0.5">
                            <Label htmlFor={itemId}>{plan.label}</Label>
                            <p className="text-sm text-muted-foreground">{plan.hint}</p>
                        </div>
                    </div>
                );
            })}
        </RadioGroup>
    );
}

export default RadioGroupDemoPreview;
