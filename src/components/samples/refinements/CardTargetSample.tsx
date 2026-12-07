import { Button } from "@registry/bases/ui-sdk/ui/button";
import {
    Card,
    CardAction,
    CardContent,
    CardDescription,
    CardFooter,
    CardHeader,
    CardTitle,
} from "@registry/bases/ui-sdk/ui/card";
import { Tooltip, TooltipContent, TooltipTrigger } from "@registry/bases/ui-sdk/ui/tooltip";
import { Share07, Star01 } from "@untitledui/icons";
import { useState } from "react";
import SampleSection from "@/components/samples/duet/SampleSection";
import SampleStage from "@/components/samples/refinements/SampleStage";
import SampleSwitch from "@/components/samples/refinements/SampleSwitch";
import { cn } from "@/lib/utils";

// The title's link stretches over the whole card with ::after, so the card is one target with one
// tab stop and one focus ring, drawn on the card itself. Inner buttons sit above the stretched
// link, so they still take their own clicks.
function CardTargetSample() {
    const [isWholeCard, setIsWholeCard] = useState(true);
    const [isStarred, setIsStarred] = useState(false);
    const [status, setStatus] = useState("");

    return (
        <SampleSection
            title="9. Card: one click target"
            bet="A card that opens something is clickable anywhere, with one clean focus ring, while its own buttons still work."
        >
            <SampleStage
                controls={
                    <SampleSwitch
                        label="Whole card clickable"
                        checked={isWholeCard}
                        onCheckedChange={setIsWholeCard}
                    />
                }
                status={status || "Click anywhere on the card, or Tab to it and press Enter."}
            >
                <Card
                    className={cn(
                        "w-full max-w-80",
                        isWholeCard &&
                            "relative cursor-pointer outline-ring transition-shadow duration-100 ease-linear hover:shadow-md has-[[data-card-link]:focus-visible]:outline-2 has-[[data-card-link]:focus-visible]:outline-offset-2",
                    )}
                >
                    <CardHeader>
                        <CardTitle>
                            <a
                                href="#atlas"
                                data-card-link
                                onClick={(event) => {
                                    event.preventDefault();
                                    setStatus("Opened Atlas.");
                                }}
                                className={cn(
                                    "rounded-sm outline-ring",
                                    isWholeCard
                                        ? "outline-none after:absolute after:inset-0"
                                        : "underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2",
                                )}
                            >
                                Atlas
                            </a>
                        </CardTitle>
                        <CardDescription>Design system for the mobile apps.</CardDescription>
                        <CardAction className="relative z-10">
                            <Tooltip>
                                <TooltipTrigger
                                    render={
                                        <Button
                                            variant="ghost"
                                            size="icon-xs"
                                            aria-label={isStarred ? "Unstar" : "Star"}
                                            aria-pressed={isStarred}
                                            onClick={() => {
                                                setIsStarred(!isStarred);
                                                setStatus(isStarred ? "Unstarred." : "Starred.");
                                            }}
                                        />
                                    }
                                >
                                    <Star01 className={cn(isStarred && "fill-current")} />
                                </TooltipTrigger>
                                <TooltipContent>{isStarred ? "Unstar" : "Star"}</TooltipContent>
                            </Tooltip>
                        </CardAction>
                    </CardHeader>
                    <CardContent>
                        24 components, 3 themes. Updated 2 hours ago by the design team.
                    </CardContent>
                    <CardFooter className="justify-end">
                        <Button
                            variant="outline"
                            size="xs"
                            className="relative z-10"
                            onClick={() => setStatus("Share sheet opened.")}
                        >
                            <Share07 data-icon="inline-start" />
                            Share
                        </Button>
                    </CardFooter>
                </Card>
            </SampleStage>
        </SampleSection>
    );
}

export default CardTargetSample;
