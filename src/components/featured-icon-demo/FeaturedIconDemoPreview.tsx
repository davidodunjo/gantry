import * as BaseFeaturedIcon from "@registry/bases/base/ui/featured-icon";
import * as UiSdkFeaturedIcon from "@registry/bases/ui-sdk/ui/featured-icon";
import type {
    featuredIconColorNames,
    featuredIconSizeNames,
    featuredIconThemeNames,
} from "@registry/styles/featured-icon";
import { Zap } from "@untitledui/icons";
import type { ComponentBase } from "@/configs/componentBases";

type FeaturedIconDemoPreviewProps = {
    base: ComponentBase;
    theme: (typeof featuredIconThemeNames)[number];
    color: (typeof featuredIconColorNames)[number];
    size: (typeof featuredIconSizeNames)[number];
};

function FeaturedIconDemoPreview({ base, theme, color, size }: FeaturedIconDemoPreviewProps) {
    const { FeaturedIcon } = base === "base" ? BaseFeaturedIcon : UiSdkFeaturedIcon;

    return (
        <div className="flex items-center justify-center p-6">
            <FeaturedIcon icon={Zap} size={size} color={color} theme={theme} />
        </div>
    );
}

export default FeaturedIconDemoPreview;
