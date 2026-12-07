import { iphoneMockupThemeNames } from "@registry/styles/iphone-mockup";
import { createFileRoute } from "@tanstack/react-router";
import ComponentPage from "@/components/ComponentPage";
import IPhoneMockupDemoPreview, {
    iphoneMockupDemoScreens,
} from "@/components/iphone-mockup-demo/IPhoneMockupDemoPreview";
import { useComponentBase } from "@/hooks/useComponentBase";
import { usePlayground } from "@/hooks/usePlayground";

export const Route = createFileRoute("/_docs/components/iphone-mockup")({
    component: IPhoneMockupPage,
});

function IPhoneMockupPage() {
    const base = useComponentBase();
    const playground = usePlayground({
        frame: { options: iphoneMockupThemeNames, initial: "auto" },
        screen: { options: iphoneMockupDemoScreens, initial: "one screen" },
    });

    return (
        <ComponentPage
            name="iPhone Mockup"
            description="A phone frame that shows a screenshot, in a light or dark body."
            playground={playground}
        >
            <IPhoneMockupDemoPreview base={base} {...playground.values} />
        </ComponentPage>
    );
}
