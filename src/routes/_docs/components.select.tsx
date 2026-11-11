import { createFileRoute } from "@tanstack/react-router";
import { HelpCircle } from "@untitledui/icons";
import { useState } from "react";
import SelectExamples from "@/components/component-examples/SelectExamples";
import ComponentPlayground from "@/components/component-playground/ComponentPlayground";
import PlaygroundControl from "@/components/component-playground/PlaygroundControl";
import ComponentPage from "@/components/ComponentPage";
import { Label } from "@/components/ui/label";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";

const sizeOptions = ["default", "md", "lg"] as const;
const stateOptions = ["default", "invalid", "disabled"] as const;

const members = [
    { name: "Olivia Rhye", handle: "@olivia" },
    { name: "Phoenix Baker", handle: "@phoenix" },
    { name: "Lana Steiner", handle: "@lana" },
    { name: "Demi Wilkinson", handle: "@demi" },
    { name: "Candice Wu", handle: "@candice" },
    { name: "Natali Craig", handle: "@natali" },
] as const;

const helpCode =
    '<Tooltip><TooltipTrigger aria-label="About team members"><HelpCircle /></TooltipTrigger><TooltipContent>Only members of this workspace.</TooltipContent></Tooltip>';

export const Route = createFileRoute("/_docs/components/select")({ component: SelectPage });

function SelectPage() {
    const [size, setSize] = useState<(typeof sizeOptions)[number]>("default");
    const [state, setState] = useState<(typeof stateOptions)[number]>("default");
    const invalid = state === "invalid";
    const sizeProp = size === "default" ? "" : ` size="${size}"`;
    const invalidProp = invalid ? " aria-invalid" : "";
    const disabledProp = state === "disabled" ? " disabled" : "";
    const hint = invalid ? "Choose a team member." : "This is a hint text to help user.";
    const hintClass = invalid ? "text-sm text-destructive" : "text-sm text-muted-foreground";
    const itemsCode = members
        .map(
            ({ name, handle }) =>
                `<SelectItem value="${name}">${name}<span>${handle}</span></SelectItem>`,
        )
        .join("");

    return (
        <ComponentPage
            examples={<SelectExamples />}
            name="Select"
            description="Picks one option from a list."
        >
            <ComponentPlayground
                code={`<div className="grid w-80 max-w-full gap-1.5"><Label htmlFor="member">Team member${helpCode}</Label><Select required${sizeProp}${disabledProp}><SelectTrigger id="member"${invalidProp}><SelectValue placeholder="Select team member" /></SelectTrigger><SelectContent>${itemsCode}</SelectContent></Select><p className="${hintClass}">${hint}</p></div>`}
                controls={
                    <>
                        <PlaygroundControl
                            label="Size"
                            options={sizeOptions}
                            value={size}
                            onChange={setSize}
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
                <div className="grid w-80 max-w-full gap-1.5">
                    <Label htmlFor="member">
                        Team member
                        <Tooltip>
                            <TooltipTrigger aria-label="About team members">
                                <HelpCircle />
                            </TooltipTrigger>
                            <TooltipContent>Only members of this workspace.</TooltipContent>
                        </Tooltip>
                    </Label>
                    <Select required size={size} disabled={state === "disabled"}>
                        <SelectTrigger id="member" aria-invalid={invalid || undefined}>
                            <SelectValue placeholder="Select team member" />
                        </SelectTrigger>
                        <SelectContent>
                            {members.map(({ name, handle }) => (
                                <SelectItem key={name} value={name}>
                                    {name}
                                    <span>{handle}</span>
                                </SelectItem>
                            ))}
                        </SelectContent>
                    </Select>
                    <p className={hintClass}>{hint}</p>
                </div>
            </ComponentPlayground>
        </ComponentPage>
    );
}
