import { spinnerSizeNames } from "@registry/styles/spinner";
import { createFileRoute } from "@tanstack/react-router";
import ComponentPage from "@/components/ComponentPage";
import SpinnerDemoPreview, {
    spinnerDemoContents,
} from "@/components/spinner-demo/SpinnerDemoPreview";
import { useComponentBase } from "@/hooks/useComponentBase";
import { usePlayground } from "@/hooks/usePlayground";

export const Route = createFileRoute("/_docs/components/spinner")({ component: SpinnerPage });

function SpinnerPage() {
    const base = useComponentBase();
    const playground = usePlayground({
        size: { options: spinnerSizeNames, initial: "default" },
        content: { options: spinnerDemoContents, initial: "with label" },
    });

    return (
        <ComponentPage
            name="Spinner"
            description="Shows that something is loading."
            playground={playground}
        >
            <SpinnerDemoPreview base={base} {...playground.values} />
        </ComponentPage>
    );
}
