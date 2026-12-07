import {
    badgeGroupAlignNames,
    badgeGroupSizeNames,
    badgeGroupVariantNames,
} from "@registry/styles/badge-group";
import { createFileRoute } from "@tanstack/react-router";
import BadgeGroupDemoPreview from "@/components/badge-group-demo/BadgeGroupDemoPreview";
import ComponentPage from "@/components/ComponentPage";
import { useComponentBase } from "@/hooks/useComponentBase";
import { usePlayground } from "@/hooks/usePlayground";

export const Route = createFileRoute("/_docs/components/badge-group")({
    component: BadgeGroupPage,
});

function BadgeGroupPage() {
    const base = useComponentBase();
    const playground = usePlayground({
        variant: { options: badgeGroupVariantNames, initial: "default" },
        size: { options: badgeGroupSizeNames, initial: "default" },
        align: { options: badgeGroupAlignNames, initial: "leading" },
    });

    return (
        <ComponentPage
            name="Badge Group"
            description="A banner pill that pairs a small badge with a line of text, to announce something new."
            playground={playground}
        >
            <BadgeGroupDemoPreview base={base} {...playground.values} />
        </ComponentPage>
    );
}
