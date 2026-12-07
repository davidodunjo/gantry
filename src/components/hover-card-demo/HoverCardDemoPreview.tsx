import * as BaseHoverCard from "@registry/bases/base/ui/hover-card";
import * as UiSdkHoverCard from "@registry/bases/ui-sdk/ui/hover-card";
import type { ComponentBase } from "@/configs/componentBases";

type HoverCardDemoPreviewProps = { base: ComponentBase };

// A profile preview on a link, the case hover cards are for.
function HoverCardDemoPreview({ base }: HoverCardDemoPreviewProps) {
    const { HoverCard, HoverCardContent, HoverCardTrigger } =
        base === "base" ? BaseHoverCard : UiSdkHoverCard;

    return (
        <div className="text-sm text-muted-foreground">
            Designed by{" "}
            <HoverCard>
                <HoverCardTrigger
                    href="#"
                    className="font-medium text-foreground underline decoration-icon underline-offset-4"
                >
                    Olivia Rhye
                </HoverCardTrigger>
                <HoverCardContent>
                    <div className="flex gap-3">
                        <div
                            aria-hidden
                            className="flex size-10 shrink-0 items-center justify-center rounded-full bg-muted text-sm font-medium text-secondary-foreground"
                        >
                            OR
                        </div>
                        <div className="flex flex-col gap-0.5">
                            <p className="text-sm font-medium text-foreground">Olivia Rhye</p>
                            <p className="text-sm text-muted-foreground">
                                Product designer. Leads the design system and its docs.
                            </p>
                        </div>
                    </div>
                </HoverCardContent>
            </HoverCard>
        </div>
    );
}

export default HoverCardDemoPreview;
