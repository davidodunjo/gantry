import { IPhoneMockup as BaseIPhoneMockup } from "@registry/bases/base/ui/iphone-mockup";
import { IPhoneMockup as UiSdkIPhoneMockup } from "@registry/bases/ui-sdk/ui/iphone-mockup";
import type { iphoneMockupThemeNames } from "@registry/styles/iphone-mockup";
import type { ComponentBase } from "@/configs/componentBases";

export const iphoneMockupDemoScreens = ["one screen", "light and dark screens"] as const;

type IPhoneMockupDemoPreviewProps = {
    base: ComponentBase;
    theme: (typeof iphoneMockupThemeNames)[number];
    screens: (typeof iphoneMockupDemoScreens)[number];
};

function IPhoneMockupDemoPreview({ base, theme, screens }: IPhoneMockupDemoPreviewProps) {
    const IPhoneMockup = base === "base" ? BaseIPhoneMockup : UiSdkIPhoneMockup;

    return (
        <IPhoneMockup
            theme={theme}
            image="/images/phone-screen-light.svg"
            imageDark={screens === "one screen" ? undefined : "/images/phone-screen-dark.svg"}
            className="w-52"
            role="img"
            aria-label="An iPhone showing a task list"
        />
    );
}

export default IPhoneMockupDemoPreview;
