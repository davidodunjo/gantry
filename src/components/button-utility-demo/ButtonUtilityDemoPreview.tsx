import { ButtonUtility as BaseButtonUtility } from "@registry/bases/base/ui/button-utility";
import { ButtonUtility as UiSdkButtonUtility } from "@registry/bases/ui-sdk/ui/button-utility";
import type {
    buttonUtilityColorNames,
    buttonUtilitySizeNames,
} from "@registry/styles/button-utility";
import { Copy01, Edit01, Trash01 } from "@untitledui/icons";
import type { ComponentBase } from "@/configs/componentBases";

type ButtonUtilityDemoPreviewProps = {
    base: ComponentBase;
    size: (typeof buttonUtilitySizeNames)[number];
    color: (typeof buttonUtilityColorNames)[number];
    disabled: boolean;
};

function ButtonUtilityDemoPreview({ base, size, color, disabled }: ButtonUtilityDemoPreviewProps) {
    const ButtonUtility = base === "base" ? BaseButtonUtility : UiSdkButtonUtility;
    return (
        <div className="flex items-center gap-2 p-6">
            <ButtonUtility
                icon={Copy01}
                tooltip="Copy"
                size={size}
                color={color}
                disabled={disabled}
            />
            <ButtonUtility
                icon={Edit01}
                tooltip="Edit"
                size={size}
                color={color}
                disabled={disabled}
            />
            <ButtonUtility
                icon={Trash01}
                tooltip="Delete"
                size={size}
                color={color}
                disabled={disabled}
            />
        </div>
    );
}

export default ButtonUtilityDemoPreview;
