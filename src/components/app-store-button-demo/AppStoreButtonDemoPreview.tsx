import { AppStoreButton as BaseAppStoreButton } from "@registry/bases/base/ui/app-store-button";
import { AppStoreButton as UiSdkAppStoreButton } from "@registry/bases/ui-sdk/ui/app-store-button";
import type { appStoreNames, appStoreSizeNames } from "@registry/styles/app-store-button-parts";
import type { ComponentBase } from "@/configs/componentBases";

type AppStoreButtonDemoPreviewProps = {
    base: ComponentBase;
    store: (typeof appStoreNames)[number];
    size: (typeof appStoreSizeNames)[number];
};

function AppStoreButtonDemoPreview({ base, store, size }: AppStoreButtonDemoPreviewProps) {
    const AppStoreButton = base === "base" ? BaseAppStoreButton : UiSdkAppStoreButton;

    return <AppStoreButton store={store} size={size} href="#" />;
}

export default AppStoreButtonDemoPreview;
