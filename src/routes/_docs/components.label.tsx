import { createFileRoute } from "@tanstack/react-router";
import { HelpCircle } from "@untitledui/icons";
import { useState } from "react";
import LabelExamples from "@/components/component-examples/LabelExamples";
import ComponentPlayground from "@/components/component-playground/ComponentPlayground";
import PlaygroundControl from "@/components/component-playground/PlaygroundControl";
import ComponentPage from "@/components/ComponentPage";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";

const controlOptions = ["input", "checkbox"] as const;
const requiredOptions = ["no", "yes"] as const;
const helpOptions = ["no", "yes"] as const;
const disabledOptions = ["no", "yes"] as const;
const helpCode =
    '<Tooltip><TooltipTrigger aria-label="About email"><HelpCircle /></TooltipTrigger><TooltipContent>Used for sign-in only.</TooltipContent></Tooltip>';

export const Route = createFileRoute("/_docs/components/label")({ component: LabelPage });

function LabelPage() {
    const [control, setControl] = useState<(typeof controlOptions)[number]>("input");
    const [required, setRequired] = useState<(typeof requiredOptions)[number]>("yes");
    const [help, setHelp] = useState<(typeof helpOptions)[number]>("yes");
    const [disabled, setDisabled] = useState<(typeof disabledOptions)[number]>("no");
    const isRequired = required === "yes";
    const hasHelp = help === "yes";
    const isDisabled = disabled === "yes";
    const controlProps = `${isRequired ? " required" : ""}${isDisabled ? " disabled" : ""}`;
    const groupDisabledProp = isDisabled ? ' data-disabled="true"' : "";
    const code =
        control === "checkbox"
            ? `<div className="flex items-center gap-2"><Checkbox id="terms"${controlProps} /><Label htmlFor="terms">Accept terms</Label></div>`
            : `<div className="group grid w-64 max-w-full gap-1.5"${groupDisabledProp}><Label htmlFor="email">Email${hasHelp ? helpCode : ""}</Label><Input id="email"${controlProps} placeholder="you@example.com" /></div>`;

    return (
        <ComponentPage
            examples={<LabelExamples />}
            name="Label"
            description="Names a form control."
        >
            <ComponentPlayground
                code={code}
                controls={
                    <>
                        <PlaygroundControl
                            label="Control"
                            options={controlOptions}
                            value={control}
                            onChange={setControl}
                        />
                        <PlaygroundControl
                            label="Required"
                            options={requiredOptions}
                            value={required}
                            onChange={setRequired}
                        />
                        {control === "input" && (
                            <PlaygroundControl
                                label="Help"
                                options={helpOptions}
                                value={help}
                                onChange={setHelp}
                            />
                        )}
                        <PlaygroundControl
                            label="Disabled"
                            options={disabledOptions}
                            value={disabled}
                            onChange={setDisabled}
                        />
                    </>
                }
            >
                {control === "checkbox" ? (
                    <div className="flex items-center gap-2">
                        <Checkbox id="terms" required={isRequired} disabled={isDisabled} />
                        <Label htmlFor="terms">Accept terms</Label>
                    </div>
                ) : (
                    <div
                        className="group grid w-64 max-w-full gap-1.5"
                        data-disabled={isDisabled ? "true" : undefined}
                    >
                        <Label htmlFor="email">
                            Email
                            {hasHelp && (
                                <Tooltip>
                                    <TooltipTrigger aria-label="About email">
                                        <HelpCircle />
                                    </TooltipTrigger>
                                    <TooltipContent>Used for sign-in only.</TooltipContent>
                                </Tooltip>
                            )}
                        </Label>
                        <Input
                            id="email"
                            required={isRequired}
                            disabled={isDisabled}
                            placeholder="you@example.com"
                        />
                    </div>
                )}
            </ComponentPlayground>
        </ComponentPage>
    );
}
