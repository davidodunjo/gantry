import { appStoreNames, appStoreSizeNames } from "@registry/styles/app-store-button-parts";
import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import AppStoreButtonDemoPreview from "@/components/app-store-button-demo/AppStoreButtonDemoPreview";
import ComponentPlayground from "@/components/component-playground/ComponentPlayground";
import PlaygroundControl from "@/components/component-playground/PlaygroundControl";
import ComponentPage from "@/components/ComponentPage";
import { validateBaseSearch } from "@/configs/componentBases";

export const Route = createFileRoute("/_docs/components/app-store-button")({
    validateSearch: validateBaseSearch,
    component: AppStoreButtonPage,
});

function AppStoreButtonPage() {
    const { base = "ui-sdk" } = Route.useSearch();
    const [store, setStore] = useState<(typeof appStoreNames)[number]>("app-store");
    const [size, setSize] = useState<(typeof appStoreSizeNames)[number]>("md");

    return (
        <ComponentPage
            name="App Store Button"
            description="The official download badge for the App Store, Google Play, Galaxy Store or AppGallery."
        >
            <ComponentPlayground
                stageKey={`${base}-${store}-${size}`}
                controls={
                    <div className="flex flex-wrap gap-x-5 gap-y-4">
                        <PlaygroundControl
                            label="Store"
                            options={appStoreNames}
                            value={store}
                            onChange={setStore}
                        />
                        <PlaygroundControl
                            label="Size"
                            options={appStoreSizeNames}
                            value={size}
                            onChange={setSize}
                        />
                    </div>
                }
            >
                <AppStoreButtonDemoPreview base={base} store={store} size={size} />
            </ComponentPlayground>
        </ComponentPage>
    );
}
