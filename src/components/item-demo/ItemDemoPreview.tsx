import * as BaseButton from "@registry/bases/base/ui/button";
import * as BaseItem from "@registry/bases/base/ui/item";
import * as BaseTooltip from "@registry/bases/base/ui/tooltip";
import * as UiSdkButton from "@registry/bases/ui-sdk/ui/button";
import * as UiSdkItem from "@registry/bases/ui-sdk/ui/item";
import * as UiSdkTooltip from "@registry/bases/ui-sdk/ui/tooltip";
import type { itemSizeNames, itemVariantNames } from "@registry/styles/item";
import { Cube01, DotsHorizontal, File05, Mail01 } from "@untitledui/icons";
import type { ComponentBase } from "@/configs/componentBases";

export const itemDemoHints = ["with hint", "title only"] as const;

const itemDemoRows = [
    { title: "Invoice 4021", description: "Sent to Olivia Rhye, 14 Oct", Icon: File05 },
    { title: "Weekly digest", description: "Every Monday at 9:00", Icon: Mail01 },
    { title: "Design system", description: "Updated 2 hours ago", Icon: Cube01 },
];

type ItemDemoPreviewProps = {
    base: ComponentBase;
    variant: (typeof itemVariantNames)[number];
    size: (typeof itemSizeNames)[number];
    hint: (typeof itemDemoHints)[number];
};

function ItemDemoPreview({ base, variant, size, hint }: ItemDemoPreviewProps) {
    const isBase = base === "base";
    const { Item, ItemActions, ItemContent, ItemDescription, ItemGroup, ItemMedia, ItemTitle } =
        isBase ? BaseItem : UiSdkItem;
    const { Tooltip, TooltipContent, TooltipTrigger } = isBase ? BaseTooltip : UiSdkTooltip;
    const { Button } = isBase ? BaseButton : UiSdkButton;

    return (
        <ItemGroup className="w-96 max-w-full gap-2">
            {itemDemoRows.map(({ title, description, Icon }) => (
                <Item key={title} variant={variant} size={size}>
                    <ItemMedia variant="icon">
                        <Icon />
                    </ItemMedia>
                    <ItemContent>
                        <ItemTitle>{title}</ItemTitle>
                        {hint === "with hint" && <ItemDescription>{description}</ItemDescription>}
                    </ItemContent>
                    <ItemActions>
                        <Tooltip>
                            <TooltipTrigger
                                render={<Button variant="ghost" size="icon-xs" aria-label="More" />}
                            >
                                <DotsHorizontal />
                            </TooltipTrigger>
                            <TooltipContent>More</TooltipContent>
                        </Tooltip>
                    </ItemActions>
                </Item>
            ))}
        </ItemGroup>
    );
}

export default ItemDemoPreview;
