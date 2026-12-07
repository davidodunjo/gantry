import { kbdVariantNames } from "@registry/styles/kbd";
import { createFileRoute } from "@tanstack/react-router";
import ComponentPage from "@/components/ComponentPage";
import KbdDemoPreview, { kbdDemoContents } from "@/components/kbd-demo/KbdDemoPreview";
import { useComponentBase } from "@/hooks/useComponentBase";
import { usePlayground } from "@/hooks/usePlayground";

export const Route = createFileRoute("/_docs/components/kbd")({ component: KbdPage });

function KbdPage() {
    const base = useComponentBase();
    const playground = usePlayground({
        variant: { options: kbdVariantNames, initial: "default" },
        content: { options: kbdDemoContents, initial: "group" },
    });

    return (
        <ComponentPage
            name="Kbd"
            description="Shows a key or a shortcut as a small key cap."
            playground={playground}
        >
            <KbdDemoPreview base={base} {...playground.values} />
        </ComponentPage>
    );
}
