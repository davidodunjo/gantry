import { Button as BaseButton } from "@registry/bases/base/ui/button";
import {
    Collapsible as BaseCollapsible,
    CollapsibleContent as BaseCollapsibleContent,
    CollapsibleTrigger as BaseCollapsibleTrigger,
} from "@registry/bases/base/ui/collapsible";
import { Button as UiSdkButton } from "@registry/bases/ui-sdk/ui/button";
import {
    Collapsible as UiSdkCollapsible,
    CollapsibleContent as UiSdkCollapsibleContent,
    CollapsibleTrigger as UiSdkCollapsibleTrigger,
} from "@registry/bases/ui-sdk/ui/collapsible";
import { ChevronDown } from "@untitledui/icons";
import type { ComponentBase } from "@/configs/componentBases";

export const collapsibleDemoStarts = ["closed", "open"] as const;

type CollapsibleDemoPreviewProps = {
    base: ComponentBase;
    start: (typeof collapsibleDemoStarts)[number];
    disabled: boolean;
};

const items = [
    { name: "Linen shirt", price: "$48.00" },
    { name: "Canvas tote", price: "$18.00" },
    { name: "Wool socks", price: "$18.00" },
] as const;

function CollapsibleDemoPreview({ base, start, disabled }: CollapsibleDemoPreviewProps) {
    const isBase = base === "base";
    const Collapsible = isBase ? BaseCollapsible : UiSdkCollapsible;
    const CollapsibleTrigger = isBase ? BaseCollapsibleTrigger : UiSdkCollapsibleTrigger;
    const CollapsibleContent = isBase ? BaseCollapsibleContent : UiSdkCollapsibleContent;
    const Button = isBase ? BaseButton : UiSdkButton;

    return (
        <Collapsible defaultOpen={start === "open"} disabled={disabled} className="w-72 max-w-full">
            <div className="flex items-center justify-between gap-2">
                <p className="text-sm font-medium text-foreground">Order #4189, 3 items</p>
                <CollapsibleTrigger
                    render={<Button variant="ghost" size="icon-xs" aria-label="Toggle items" />}
                >
                    <ChevronDown />
                </CollapsibleTrigger>
            </div>
            <CollapsibleContent>
                <ul className="flex flex-col gap-1 pt-2 text-sm text-muted-foreground">
                    {items.map(({ name, price }) => (
                        <li key={name} className="flex justify-between">
                            <span>{name}</span>
                            <span>{price}</span>
                        </li>
                    ))}
                </ul>
            </CollapsibleContent>
        </Collapsible>
    );
}

export default CollapsibleDemoPreview;
