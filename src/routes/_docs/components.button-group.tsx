import { createFileRoute } from "@tanstack/react-router";
import { Archive, Edit01, Trash01 } from "@untitledui/icons";
import { useState } from "react";
import ButtonGroupExamples from "@/components/component-examples/ButtonGroupExamples";
import ComponentPlayground from "@/components/component-playground/ComponentPlayground";
import PlaygroundControl from "@/components/component-playground/PlaygroundControl";
import ComponentPage from "@/components/ComponentPage";
import { Button } from "@/components/ui/button";
import { ButtonGroup } from "@/components/ui/button-group";

const sizeOptions = ["default", "md", "lg"] as const;
const orientationOptions = ["horizontal", "vertical"] as const;
const iconOptions = ["none", "start", "only"] as const;

const actions = [
    { label: "Archive", icon: Archive, iconName: "Archive" },
    { label: "Edit", icon: Edit01, iconName: "Edit01" },
    { label: "Delete", icon: Trash01, iconName: "Trash01" },
] as const;

const iconSizes = { default: "icon", md: "icon-md", lg: "icon-lg" } as const;

export const Route = createFileRoute("/_docs/components/button-group")({
    component: ButtonGroupPage,
});

function ButtonGroupPage() {
    const [size, setSize] = useState<(typeof sizeOptions)[number]>("default");
    const [orientation, setOrientation] =
        useState<(typeof orientationOptions)[number]>("horizontal");
    const [icon, setIcon] = useState<(typeof iconOptions)[number]>("none");
    const buttonSize = icon === "only" ? iconSizes[size] : size;
    const sizeProp = buttonSize === "default" ? "" : ` size="${buttonSize}"`;
    const orientationProp = orientation === "horizontal" ? "" : ` orientation="${orientation}"`;
    const buttonsCode = actions
        .map(({ label, iconName }) => {
            if (icon === "only") {
                return `<Button variant="outline"${sizeProp} aria-label="${label}"><${iconName} /></Button>`;
            }
            const iconCode = icon === "start" ? `<${iconName} data-icon="inline-start" />` : "";
            return `<Button variant="outline"${sizeProp}>${iconCode}${label}</Button>`;
        })
        .join("");

    return (
        <ComponentPage
            examples={<ButtonGroupExamples />}
            name="Button Group"
            description="Joins related buttons into one control."
        >
            <ComponentPlayground
                code={`<ButtonGroup${orientationProp} aria-label="Actions">${buttonsCode}</ButtonGroup>`}
                controls={
                    <>
                        <PlaygroundControl
                            label="Size"
                            options={sizeOptions}
                            value={size}
                            onChange={setSize}
                        />
                        <PlaygroundControl
                            label="Orientation"
                            options={orientationOptions}
                            value={orientation}
                            onChange={setOrientation}
                        />
                        <PlaygroundControl
                            label="Icon"
                            options={iconOptions}
                            value={icon}
                            onChange={setIcon}
                        />
                    </>
                }
            >
                <ButtonGroup orientation={orientation} aria-label="Actions">
                    {actions.map(({ label, icon: Icon }) =>
                        icon === "only" ? (
                            <Button
                                key={label}
                                variant="outline"
                                size={buttonSize}
                                aria-label={label}
                            >
                                <Icon />
                            </Button>
                        ) : (
                            <Button key={label} variant="outline" size={buttonSize}>
                                {icon === "start" && <Icon data-icon="inline-start" />}
                                {label}
                            </Button>
                        ),
                    )}
                </ButtonGroup>
            </ComponentPlayground>
        </ComponentPage>
    );
}
