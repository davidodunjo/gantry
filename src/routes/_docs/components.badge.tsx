import { badgeShapeNames, badgeSizeNames, badgeVariantNames } from "@registry/styles/badge";
import { createFileRoute } from "@tanstack/react-router";
import BadgeDemoPreview, { badgeDemoContents } from "@/components/badge-demo/BadgeDemoPreview";
import ComponentPage from "@/components/ComponentPage";
import { useComponentBase } from "@/hooks/useComponentBase";
import { usePlayground } from "@/hooks/usePlayground";

export const Route = createFileRoute("/_docs/components/badge")({ component: BadgePage });

function BadgePage() {
    const base = useComponentBase();
    const playground = usePlayground({
        variant: { options: badgeVariantNames, initial: "default" },
        size: { options: badgeSizeNames, initial: "md" },
        shape: { options: badgeShapeNames, initial: "pill" },
        content: { options: badgeDemoContents, initial: "text" },
    });

    return (
        <ComponentPage
            name="Badge"
            description="Labels an item with a short status or category."
            playground={playground}
        >
            <BadgeDemoPreview base={base} {...playground.values} />
        </ComponentPage>
    );
}
