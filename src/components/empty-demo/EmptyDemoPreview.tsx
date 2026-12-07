import { Button as BaseButton } from "@registry/bases/base/ui/button";
import * as BaseEmpty from "@registry/bases/base/ui/empty";
import { Button as UiSdkButton } from "@registry/bases/ui-sdk/ui/button";
import * as UiSdkEmpty from "@registry/bases/ui-sdk/ui/empty";
import type { emptySizeNames } from "@registry/styles/empty";
import { Plus, SearchLg } from "@untitledui/icons";
import type { ComponentBase } from "@/configs/componentBases";

export const emptyDemoMedia = ["icon", "none"] as const;
export const emptyDemoActions = ["none", "one", "two"] as const;

type EmptyDemoPreviewProps = {
    base: ComponentBase;
    size: (typeof emptySizeNames)[number];
    media: (typeof emptyDemoMedia)[number];
    actions: (typeof emptyDemoActions)[number];
};

function EmptyDemoPreview({ base, size, media, actions }: EmptyDemoPreviewProps) {
    const isBase = base === "base";
    const { Empty, EmptyContent, EmptyDescription, EmptyHeader, EmptyMedia, EmptyTitle } = isBase
        ? BaseEmpty
        : UiSdkEmpty;
    const Button = isBase ? BaseButton : UiSdkButton;

    return (
        <Empty size={size}>
            <EmptyHeader>
                {media === "icon" && (
                    <EmptyMedia variant="icon">
                        <SearchLg />
                    </EmptyMedia>
                )}
                <EmptyTitle>No results found</EmptyTitle>
                <EmptyDescription>
                    Your search did not match any projects. Try another term or create a new one.
                </EmptyDescription>
            </EmptyHeader>
            {actions !== "none" && (
                <EmptyContent>
                    {actions === "two" && <Button variant="outline">Clear search</Button>}
                    <Button>
                        <Plus data-icon="inline-start" />
                        New project
                    </Button>
                </EmptyContent>
            )}
        </Empty>
    );
}

export default EmptyDemoPreview;
