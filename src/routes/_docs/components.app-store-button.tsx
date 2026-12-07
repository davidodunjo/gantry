import { appStoreNames, appStoreSizeNames } from "@registry/styles/app-store-button-parts";
import { createFileRoute } from "@tanstack/react-router";
import AppStoreButtonDemoPreview from "@/components/app-store-button-demo/AppStoreButtonDemoPreview";
import ComponentPage from "@/components/ComponentPage";
import { useComponentBase } from "@/hooks/useComponentBase";
import { usePlayground } from "@/hooks/usePlayground";

export const Route = createFileRoute("/_docs/components/app-store-button")({
    component: AppStoreButtonPage,
});

function AppStoreButtonPage() {
    const base = useComponentBase();
    const playground = usePlayground({
        store: { options: appStoreNames, initial: "app-store" },
        size: { options: appStoreSizeNames, initial: "md" },
    });

    return (
        <ComponentPage
            name="App Store Button"
            description="The official download badge for the App Store, Google Play, Galaxy Store or AppGallery."
            playground={playground}
        >
            <AppStoreButtonDemoPreview base={base} {...playground.values} />
        </ComponentPage>
    );
}
