import { createFileRoute } from "@tanstack/react-router";
import { Bold01, Italic01, Underline01 } from "@untitledui/icons";
import { useState } from "react";
import ToggleGroupExamples from "@/components/component-examples/ToggleGroupExamples";
import ComponentPlayground from "@/components/component-playground/ComponentPlayground";
import PlaygroundControl from "@/components/component-playground/PlaygroundControl";
import ComponentPage from "@/components/ComponentPage";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";

const typeOptions = ["single", "multiple"] as const;
const variantOptions = ["outline", "default"] as const;
const sizeOptions = ["default", "md", "lg"] as const;

const periods = [
    { value: "daily", label: "Daily" },
    { value: "weekly", label: "Weekly" },
    { value: "monthly", label: "Monthly" },
] as const;

const formats = [
    { value: "bold", label: "Bold", icon: Bold01, iconName: "Bold01" },
    { value: "italic", label: "Italic", icon: Italic01, iconName: "Italic01" },
    { value: "underline", label: "Underline", icon: Underline01, iconName: "Underline01" },
] as const;

const iconSizes = { default: "icon", md: "icon-md", lg: "icon-lg" } as const;

export const Route = createFileRoute("/_docs/components/toggle-group")({
    component: ToggleGroupPage,
});

function ToggleGroupPage() {
    const [type, setType] = useState<(typeof typeOptions)[number]>("single");
    const [variant, setVariant] = useState<(typeof variantOptions)[number]>("outline");
    const [size, setSize] = useState<(typeof sizeOptions)[number]>("default");
    const multiple = type === "multiple";
    const groupSize = multiple ? iconSizes[size] : size;
    const variantProp = variant === "outline" ? "" : ` variant="${variant}"`;
    const sizeProp = groupSize === "default" ? "" : ` size="${groupSize}"`;
    const itemsCode = multiple
        ? formats
              .map(
                  ({ value, label, iconName }) =>
                      `<ToggleGroupItem value="${value}" aria-label="${label}"><${iconName} /></ToggleGroupItem>`,
              )
              .join("")
        : periods
              .map(
                  ({ value, label }) =>
                      `<ToggleGroupItem value="${value}">${label}</ToggleGroupItem>`,
              )
              .join("");
    const valueProp = multiple ? `multiple defaultValue={["bold"]}` : `defaultValue={["weekly"]}`;

    return (
        <ComponentPage
            examples={<ToggleGroupExamples />}
            name="Toggle Group"
            description="Picks one or more options from a set."
        >
            <ComponentPlayground
                code={`<ToggleGroup ${valueProp}${variantProp}${sizeProp} aria-label="${multiple ? "Text style" : "Period"}">${itemsCode}</ToggleGroup>`}
                controls={
                    <>
                        <PlaygroundControl
                            label="Type"
                            options={typeOptions}
                            value={type}
                            onChange={setType}
                        />
                        <PlaygroundControl
                            label="Variant"
                            options={variantOptions}
                            value={variant}
                            onChange={setVariant}
                        />
                        <PlaygroundControl
                            label="Size"
                            options={sizeOptions}
                            value={size}
                            onChange={setSize}
                        />
                    </>
                }
            >
                {multiple ? (
                    <ToggleGroup
                        multiple
                        defaultValue={["bold"]}
                        variant={variant}
                        size={groupSize}
                        aria-label="Text style"
                    >
                        {formats.map(({ value, label, icon: Icon }) => (
                            <ToggleGroupItem key={value} value={value} aria-label={label}>
                                <Icon />
                            </ToggleGroupItem>
                        ))}
                    </ToggleGroup>
                ) : (
                    <ToggleGroup
                        defaultValue={["weekly"]}
                        variant={variant}
                        size={groupSize}
                        aria-label="Period"
                    >
                        {periods.map(({ value, label }) => (
                            <ToggleGroupItem key={value} value={value}>
                                {label}
                            </ToggleGroupItem>
                        ))}
                    </ToggleGroup>
                )}
            </ComponentPlayground>
        </ComponentPage>
    );
}
