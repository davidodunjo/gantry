import * as BaseButtonUtility from "@registry/bases/base/ui/button-utility";
import * as UiSdkButtonUtility from "@registry/bases/ui-sdk/ui/button-utility";
import type {
    buttonUtilityColorNames,
    buttonUtilitySizeNames,
} from "@registry/styles/button-utility";
import { Copy01, Edit01, Trash01 } from "@untitledui/icons";
import type { ComponentBase } from "@/configs/componentBases";
import type { disabledDemoStates } from "@/configs/demoOptions";

type ButtonUtilityDemoPreviewProps = {
    base: ComponentBase;
    color: (typeof buttonUtilityColorNames)[number];
    size: (typeof buttonUtilitySizeNames)[number];
    state: (typeof disabledDemoStates)[number];
};

const actions = [
    { tooltip: "Copy", icon: Copy01 },
    { tooltip: "Edit", icon: Edit01 },
    { tooltip: "Delete", icon: Trash01 },
];

function ButtonUtilityDemoPreview({ base, color, size, state }: ButtonUtilityDemoPreviewProps) {
    const { ButtonUtility } = base === "base" ? BaseButtonUtility : UiSdkButtonUtility;

    return (
        <div className="flex items-center gap-2 p-6">
            {actions.map(({ tooltip, icon }) => (
                <ButtonUtility
                    key={tooltip}
                    icon={icon}
                    tooltip={tooltip}
                    size={size}
                    color={color}
                    disabled={state === "disabled"}
                />
            ))}
        </div>
    );
}

export default ButtonUtilityDemoPreview;
