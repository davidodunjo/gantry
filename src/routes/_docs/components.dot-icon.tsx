import { dotIconSizeNames } from "@registry/styles/dot-icon";
import { createFileRoute } from "@tanstack/react-router";
import ComponentPage from "@/components/ComponentPage";
import DotIconDemoPreview, {
    dotIconDemoColours,
} from "@/components/dot-icon-demo/DotIconDemoPreview";
import { useComponentBase } from "@/hooks/useComponentBase";
import { usePlayground } from "@/hooks/usePlayground";

export const Route = createFileRoute("/_docs/components/dot-icon")({ component: DotIconPage });

function DotIconPage() {
    const base = useComponentBase();
    const playground = usePlayground({
        size: { options: dotIconSizeNames, initial: "default" },
        colour: { options: dotIconDemoColours, initial: "success" },
    });

    return (
        <ComponentPage
            name="Dot Icon"
            description="A small filled dot in the current text colour, for status and list markers."
            playground={playground}
        >
            <DotIconDemoPreview base={base} {...playground.values} />
        </ComponentPage>
    );
}
