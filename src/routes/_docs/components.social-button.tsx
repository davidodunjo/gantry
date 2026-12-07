import { socialNames, socialSizeNames, socialThemeNames } from "@registry/styles/social-button";
import { createFileRoute } from "@tanstack/react-router";
import ComponentPage from "@/components/ComponentPage";
import SocialButtonDemoPreview, {
    socialDemoLabels,
} from "@/components/social-button-demo/SocialButtonDemoPreview";
import { disabledDemoStates } from "@/configs/demoOptions";
import { useComponentBase } from "@/hooks/useComponentBase";
import { usePlayground } from "@/hooks/usePlayground";

export const Route = createFileRoute("/_docs/components/social-button")({
    component: SocialButtonPage,
});

function SocialButtonPage() {
    const base = useComponentBase();
    const playground = usePlayground({
        social: { options: socialNames, initial: "google" },
        theme: { options: socialThemeNames, initial: "brand" },
        size: { options: socialSizeNames, initial: "lg" },
        label: { options: socialDemoLabels, initial: "label" },
        state: { options: disabledDemoStates, initial: "idle", restage: false },
    });

    return (
        <ComponentPage
            name="Social Button"
            description="Signs in or signs up with a social network, in its own colours or in neutral ones."
            playground={playground}
        >
            <SocialButtonDemoPreview base={base} {...playground.values} />
        </ComponentPage>
    );
}
