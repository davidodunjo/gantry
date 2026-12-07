import { ScrollArea as BaseScrollArea } from "@registry/bases/base/ui/scroll-area";
import { ScrollArea as UiSdkScrollArea } from "@registry/bases/ui-sdk/ui/scroll-area";
import type { ComponentBase } from "@/configs/componentBases";

export const scrollAreaDemoOrientations = ["vertical", "horizontal", "both"] as const;

type ScrollAreaDemoPreviewProps = {
    base: ComponentBase;
    orientation: (typeof scrollAreaDemoOrientations)[number];
};

const tags = Array.from({ length: 40 }, (_, index) => `v1.2.0-beta.${40 - index}`);

function ScrollAreaDemoPreview({ base, orientation }: ScrollAreaDemoPreviewProps) {
    const ScrollArea = base === "base" ? BaseScrollArea : UiSdkScrollArea;
    const wide = orientation !== "vertical";

    return (
        <ScrollArea
            orientation={orientation}
            className="h-64 w-64 max-w-full rounded-lg bg-card shadow-xs ring-1 ring-border"
        >
            <div className={wide ? "w-96 p-3" : "p-3"}>
                <h3 className="mb-2 text-sm font-medium text-foreground">Tags</h3>
                <ul className="flex flex-col gap-1.5 text-sm text-muted-foreground">
                    {tags.map((tag) => (
                        <li key={tag} className="whitespace-nowrap">
                            {tag}
                            {wide && " - released with a long note that needs sideways scrolling"}
                        </li>
                    ))}
                </ul>
            </div>
        </ScrollArea>
    );
}

export default ScrollAreaDemoPreview;
