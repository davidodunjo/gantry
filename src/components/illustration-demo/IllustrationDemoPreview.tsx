import { Illustration as BaseIllustration } from "@registry/bases/base/ui/illustration";
import { Illustration as UiSdkIllustration } from "@registry/bases/ui-sdk/ui/illustration";
import type { illustrationNames, illustrationSizeNames } from "@registry/styles/illustration-parts";
import type { ComponentBase } from "@/configs/componentBases";

type IllustrationDemoPreviewProps = {
    base: ComponentBase;
    type: (typeof illustrationNames)[number];
    size: (typeof illustrationSizeNames)[number];
};

function IllustrationDemoPreview({ base, type, size }: IllustrationDemoPreviewProps) {
    const Illustration = base === "base" ? BaseIllustration : UiSdkIllustration;
    return <Illustration type={type} size={size} />;
}

export default IllustrationDemoPreview;
