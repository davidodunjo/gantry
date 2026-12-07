import * as BaseButton from "@registry/bases/base/ui/button";
import * as BaseCollapsible from "@registry/bases/base/ui/collapsible";
import * as UiSdkButton from "@registry/bases/ui-sdk/ui/button";
import * as UiSdkCollapsible from "@registry/bases/ui-sdk/ui/collapsible";
import { ChevronDown } from "@untitledui/icons";
import type { ComponentBase } from "@/configs/componentBases";
import type { disabledDemoStates } from "@/configs/demoOptions";

export const collapsibleDemoStarts = ["closed", "open"] as const;

type CollapsibleDemoPreviewProps = {
    base: ComponentBase;
    start: (typeof collapsibleDemoStarts)[number];
    state: (typeof disabledDemoStates)[number];
};

const items = [
    { name: "Linen shirt", price: "$48.00" },
    { name: "Canvas tote", price: "$18.00" },
    { name: "Wool socks", price: "$18.00" },
] as const;

function CollapsibleDemoPreview({ base, start, state }: CollapsibleDemoPreviewProps) {
    const isBase = base === "base";
    const { Collapsible, CollapsibleContent, CollapsibleTrigger } = isBase
        ? BaseCollapsible
        : UiSdkCollapsible;
    const { Button } = isBase ? BaseButton : UiSdkButton;

    return (
        <Collapsible
            defaultOpen={start === "open"}
            disabled={state === "disabled"}
            className="w-72 max-w-full"
        >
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
