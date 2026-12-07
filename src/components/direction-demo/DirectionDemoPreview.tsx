import { Button as BaseButton } from "@registry/bases/base/ui/button";
import { DirectionProvider as BaseDirectionProvider } from "@registry/bases/base/ui/direction";
import * as BaseItem from "@registry/bases/base/ui/item";
import * as BaseTabs from "@registry/bases/base/ui/tabs";
import { Button as UiSdkButton } from "@registry/bases/ui-sdk/ui/button";
import { DirectionProvider as UiSdkDirectionProvider } from "@registry/bases/ui-sdk/ui/direction";
import * as UiSdkItem from "@registry/bases/ui-sdk/ui/item";
import * as UiSdkTabs from "@registry/bases/ui-sdk/ui/tabs";
import { ArrowRight, Mail01 } from "@untitledui/icons";
import type { ComponentBase } from "@/configs/componentBases";

export const directionDemoDirections = ["ltr", "rtl"] as const;

type DirectionDemoPreviewProps = {
    base: ComponentBase;
    direction: (typeof directionDemoDirections)[number];
};

function DirectionDemoPreview({ base, direction }: DirectionDemoPreviewProps) {
    const isBase = base === "base";
    const DirectionProvider = isBase ? BaseDirectionProvider : UiSdkDirectionProvider;
    const { Item, ItemActions, ItemContent, ItemDescription, ItemMedia, ItemTitle } = isBase
        ? BaseItem
        : UiSdkItem;
    const { Tabs, TabsList, TabsTrigger } = isBase ? BaseTabs : UiSdkTabs;
    const Button = isBase ? BaseButton : UiSdkButton;

    return (
        <DirectionProvider direction={direction}>
            <div dir={direction} className="flex w-96 max-w-full flex-col gap-4">
                <Tabs defaultValue="inbox">
                    <TabsList>
                        <TabsTrigger value="inbox">Inbox</TabsTrigger>
                        <TabsTrigger value="sent">Sent</TabsTrigger>
                        <TabsTrigger value="drafts">Drafts</TabsTrigger>
                    </TabsList>
                </Tabs>
                <Item variant="outline">
                    <ItemMedia variant="icon">
                        <Mail01 />
                    </ItemMedia>
                    <ItemContent>
                        <ItemTitle>Weekly digest</ItemTitle>
                        <ItemDescription>Every Monday at 9:00</ItemDescription>
                    </ItemContent>
                    <ItemActions>
                        <Button variant="outline" size="xs">
                            Open
                            <ArrowRight data-icon="inline-end" className="rtl:rotate-180" />
                        </Button>
                    </ItemActions>
                </Item>
            </div>
        </DirectionProvider>
    );
}

export default DirectionDemoPreview;
