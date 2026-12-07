import { itemSizeNames, itemVariantNames } from "@registry/styles/item";
import { createFileRoute } from "@tanstack/react-router";
import ComponentPage from "@/components/ComponentPage";
import ItemDemoPreview, { itemDemoHints } from "@/components/item-demo/ItemDemoPreview";
import { useComponentBase } from "@/hooks/useComponentBase";
import { usePlayground } from "@/hooks/usePlayground";

export const Route = createFileRoute("/_docs/components/item")({ component: ItemPage });

function ItemPage() {
    const base = useComponentBase();
    const playground = usePlayground({
        variant: { options: itemVariantNames, initial: "outline" },
        size: { options: itemSizeNames, initial: "default" },
        hint: { options: itemDemoHints, initial: "with hint" },
    });

    return (
        <ComponentPage
            name="Item"
            description="A row with media, a title, an optional hint and actions, for lists of things."
            playground={playground}
        >
            <ItemDemoPreview base={base} {...playground.values} />
        </ComponentPage>
    );
}
