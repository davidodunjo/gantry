import * as BaseCheckbox from "@registry/bases/base/ui/checkbox";
import * as BaseField from "@registry/bases/base/ui/field";
import * as BaseInput from "@registry/bases/base/ui/input";
import * as UiSdkCheckbox from "@registry/bases/ui-sdk/ui/checkbox";
import * as UiSdkField from "@registry/bases/ui-sdk/ui/field";
import * as UiSdkInput from "@registry/bases/ui-sdk/ui/input";
import type { InputSize } from "@registry/styles/input";
import type { ComponentBase } from "@/configs/componentBases";
import type { fieldDemoStates } from "@/configs/demoOptions";

type FieldDemoPreviewProps = {
    base: ComponentBase;
    size: InputSize;
    state: (typeof fieldDemoStates)[number];
};

function FieldDemoPreview({ base, size, state }: FieldDemoPreviewProps) {
    const isBase = base === "base";
    const { Field, FieldContent, FieldDescription, FieldError, FieldGroup, FieldLabel } = isBase
        ? BaseField
        : UiSdkField;
    const { Input } = isBase ? BaseInput : UiSdkInput;
    const { Checkbox } = isBase ? BaseCheckbox : UiSdkCheckbox;
    const invalid = state === "invalid";
    const disabled = state === "disabled";
    const fieldProps = isBase ? {} : { disabled, invalid };
    const emailLabelProps = isBase ? { htmlFor: "field-demo-email" } : {};
    const emailProps = isBase ? { id: "field-demo-email" } : {};
    const termsLabelProps = isBase ? { htmlFor: "field-demo-terms" } : {};
    const termsProps = isBase ? { id: "field-demo-terms" } : {};

    return (
        <FieldGroup className="w-80 max-w-full">
            <Field {...fieldProps}>
                <FieldLabel {...emailLabelProps}>Email</FieldLabel>
                <Input
                    {...emailProps}
                    size={size}
                    type="email"
                    name="email"
                    placeholder="olivia@marklite.com"
                    disabled={disabled}
                    aria-invalid={invalid || undefined}
                />
                {invalid ? (
                    <FieldError>That email is already registered.</FieldError>
                ) : (
                    <FieldDescription>We will only use it to sign you in.</FieldDescription>
                )}
            </Field>
            <Field orientation="horizontal">
                <Checkbox {...termsProps} disabled={disabled} />
                <FieldContent>
                    <FieldLabel {...termsLabelProps}>Accept the terms</FieldLabel>
                    <FieldDescription>You agree to our terms of service.</FieldDescription>
                </FieldContent>
            </Field>
        </FieldGroup>
    );
}

export default FieldDemoPreview;
