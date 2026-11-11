import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import FieldExamples from "@/components/component-examples/FieldExamples";
import ComponentPlayground from "@/components/component-playground/ComponentPlayground";
import PlaygroundControl from "@/components/component-playground/PlaygroundControl";
import ComponentPage from "@/components/ComponentPage";
import { Checkbox } from "@/components/ui/checkbox";
import {
    Field,
    FieldContent,
    FieldDescription,
    FieldError,
    FieldLabel,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";

const orientationOptions = ["vertical", "horizontal"] as const;
const stateOptions = ["default", "invalid", "disabled"] as const;

export const Route = createFileRoute("/_docs/components/field")({ component: FieldPage });

function FieldPage() {
    const [orientation, setOrientation] = useState<(typeof orientationOptions)[number]>("vertical");
    const [state, setState] = useState<(typeof stateOptions)[number]>("default");
    const isInvalid = state === "invalid";
    const isDisabled = state === "disabled";
    const isHorizontal = orientation === "horizontal";
    const fieldState = `${isInvalid ? " data-invalid" : ""}${isDisabled ? " data-disabled" : ""}`;
    const controlState = `${isInvalid ? " aria-invalid" : ""}${isDisabled ? " disabled" : ""}`;
    const errorMessage = isHorizontal ? "Accept the terms to continue." : "Enter a valid email.";
    const helpMessage = isHorizontal ? "You can read them first." : "We only use this to sign in.";
    const messageCode = isInvalid
        ? `<FieldError>${errorMessage}</FieldError>`
        : `<FieldDescription>${helpMessage}</FieldDescription>`;
    const message = isInvalid ? (
        <FieldError>{errorMessage}</FieldError>
    ) : (
        <FieldDescription>{helpMessage}</FieldDescription>
    );
    const verticalCode = `<Field${fieldState} className="w-72 max-w-full"><FieldLabel htmlFor="work-email">Work email</FieldLabel><Input id="work-email"${controlState} placeholder="you@company.com" />${messageCode}</Field>`;
    const horizontalCode = `<Field orientation="horizontal"${fieldState} className="w-72 max-w-full"><Checkbox id="accept-terms"${controlState} /><FieldContent><FieldLabel htmlFor="accept-terms">Accept the terms</FieldLabel>${messageCode}</FieldContent></Field>`;

    return (
        <ComponentPage
            examples={<FieldExamples />}
            name="Field"
            description="Pairs a control with its label, help and error."
        >
            <ComponentPlayground
                code={isHorizontal ? horizontalCode : verticalCode}
                controls={
                    <>
                        <PlaygroundControl
                            label="Orientation"
                            options={orientationOptions}
                            value={orientation}
                            onChange={setOrientation}
                        />
                        <PlaygroundControl
                            label="State"
                            options={stateOptions}
                            value={state}
                            onChange={setState}
                        />
                    </>
                }
            >
                {isHorizontal ? (
                    <Field
                        orientation="horizontal"
                        data-invalid={isInvalid || undefined}
                        data-disabled={isDisabled || undefined}
                        className="w-72 max-w-full"
                    >
                        <Checkbox
                            id="accept-terms"
                            aria-invalid={isInvalid || undefined}
                            disabled={isDisabled}
                        />
                        <FieldContent>
                            <FieldLabel htmlFor="accept-terms">Accept the terms</FieldLabel>
                            {message}
                        </FieldContent>
                    </Field>
                ) : (
                    <Field
                        data-invalid={isInvalid || undefined}
                        data-disabled={isDisabled || undefined}
                        className="w-72 max-w-full"
                    >
                        <FieldLabel htmlFor="work-email">Work email</FieldLabel>
                        <Input
                            id="work-email"
                            aria-invalid={isInvalid || undefined}
                            disabled={isDisabled}
                            placeholder="you@company.com"
                        />
                        {message}
                    </Field>
                )}
            </ComponentPlayground>
        </ComponentPage>
    );
}
