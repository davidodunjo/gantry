import * as BaseCheckbox from "@registry/bases/base/ui/checkbox";
import * as BaseField from "@registry/bases/base/ui/field";
import * as BaseInput from "@registry/bases/base/ui/input";
import * as UiSdkCheckbox from "@registry/bases/ui-sdk/ui/checkbox";
import * as UiSdkField from "@registry/bases/ui-sdk/ui/field";
import * as UiSdkInput from "@registry/bases/ui-sdk/ui/input";
import type { InputSize } from "@registry/styles/input";
import type { ComponentBase } from "@/configs/componentBases";
import type { FieldDemo } from "@/hooks/useFieldDemo";

type FieldDemoPreviewProps = { demo: FieldDemo<InputSize>; base: ComponentBase };

function FieldDemoPreview({ demo, base }: FieldDemoPreviewProps) {
    const { Field, FieldContent, FieldDescription, FieldError, FieldGroup, FieldLabel } =
        base === "base" ? BaseField : UiSdkField;
    const { Input } = base === "base" ? BaseInput : UiSdkInput;
    const { Checkbox } = base === "base" ? BaseCheckbox : UiSdkCheckbox;
    const invalid = demo.state === "invalid";
    const disabled = demo.state === "disabled";
    // UI SDK's Field links its parts and takes the state; Base UI's is plain markup, so ids and
    // the invalid flag go on the parts by hand.
    const fieldProps = base === "base" ? {} : { disabled, invalid };
    const labelProps = base === "base" ? { htmlFor: "field-demo-email" } : {};
    const termsLabelProps = base === "base" ? { htmlFor: "field-demo-terms" } : {};
    const inputProps = base === "base" ? { id: "field-demo-email" } : {};
    const termsProps = base === "base" ? { id: "field-demo-terms" } : {};

    return (
        <FieldGroup className="w-80 max-w-full">
            <Field {...fieldProps}>
                <FieldLabel {...labelProps}>Email</FieldLabel>
                <Input
                    {...inputProps}
                    size={demo.size}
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
