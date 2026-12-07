import { Button } from "@registry/bases/ui-sdk/ui/button";
import {
    Sheet,
    SheetContent,
    SheetDescription,
    SheetFooter,
    SheetHeader,
    SheetTitle,
    SheetTrigger,
} from "@registry/bases/ui-sdk/ui/sheet";
import { useState } from "react";
import SampleSection from "@/components/samples/duet/SampleSection";
import SampleStage from "@/components/samples/refinements/SampleStage";
import SampleSwitch from "@/components/samples/refinements/SampleSwitch";
import useDragToClose from "@/components/samples/refinements/useDragToClose";

type Side = "right" | "bottom";

type FlingSheetProps = { side: Side; usesVelocity: boolean; resists: boolean };

// The real UI SDK Sheet, dragged by its body. Release decides: a fling toward the edge closes it
// however short the drag; otherwise it must pass half its size, or it springs back.
function FlingSheet({ side, usesVelocity, resists }: FlingSheetProps) {
    const [isOpen, setIsOpen] = useState(false);
    const drag = useDragToClose({
        direction: side === "right" ? "right" : "down",
        onClose: () => setIsOpen(false),
        usesVelocity,
        resists,
    });

    return (
        <Sheet open={isOpen} onOpenChange={setIsOpen}>
            <SheetTrigger render={<Button variant="outline" />}>
                {side === "right" ? "Open sheet" : "Open drawer"}
            </SheetTrigger>
            <SheetContent side={side} className="touch-none select-none" {...drag}>
                {side === "bottom" && (
                    <div
                        aria-hidden="true"
                        className="mx-auto mt-3 -mb-1 h-1 w-9 shrink-0 rounded-full bg-input"
                    />
                )}
                <SheetHeader>
                    <SheetTitle>Filters</SheetTitle>
                    <SheetDescription>
                        Drag {side === "right" ? "right" : "down"} anywhere on the panel. Flick it
                        to close; pull the other way to feel the edge.
                    </SheetDescription>
                </SheetHeader>
                <div className="grid min-h-32 flex-1 place-items-center px-4 text-sm text-muted-foreground">
                    Panel content
                </div>
                <SheetFooter>
                    <Button size="xs" onClick={() => setIsOpen(false)}>
                        Apply
                    </Button>
                </SheetFooter>
            </SheetContent>
        </Sheet>
    );
}

function SheetFlingSample() {
    const [usesVelocity, setUsesVelocity] = useState(true);
    const [resists, setResists] = useState(true);

    return (
        <SampleSection
            title="4. Sheet and Drawer: fling to close"
            bet="A quick flick closes the panel even over a short distance, and dragging past the open edge resists like a rubber band."
        >
            <SampleStage
                controls={
                    <>
                        <SampleSwitch
                            label="Fling closes"
                            checked={usesVelocity}
                            onCheckedChange={setUsesVelocity}
                        />
                        <SampleSwitch
                            label="Resist past the edge"
                            checked={resists}
                            onCheckedChange={setResists}
                        />
                    </>
                }
                status="Off, only distance counts: drag past half the panel to close it."
            >
                <FlingSheet side="right" usesVelocity={usesVelocity} resists={resists} />
                <FlingSheet side="bottom" usesVelocity={usesVelocity} resists={resists} />
            </SampleStage>
        </SampleSection>
    );
}

export default SheetFlingSample;
