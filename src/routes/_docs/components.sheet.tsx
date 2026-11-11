import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import SheetExamples from "@/components/component-examples/SheetExamples";
import ComponentPlayground from "@/components/component-playground/ComponentPlayground";
import PlaygroundControl from "@/components/component-playground/PlaygroundControl";
import ComponentPage from "@/components/ComponentPage";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
    Sheet,
    SheetClose,
    SheetContent,
    SheetDescription,
    SheetFooter,
    SheetHeader,
    SheetTitle,
    SheetTrigger,
} from "@/components/ui/sheet";

const sideOptions = ["right", "left", "top", "bottom"] as const;

const bodyCode =
    '<SheetHeader><SheetTitle>Edit profile</SheetTitle><SheetDescription>Update how your name and email appear.</SheetDescription></SheetHeader><div className="grid gap-4 px-4 md:px-6"><div className="grid gap-1.5"><Label htmlFor="sheet-name">Name</Label><Input id="sheet-name" defaultValue="Olivia Rhye" /></div><div className="grid gap-1.5"><Label htmlFor="sheet-email">Email</Label><Input id="sheet-email" defaultValue="olivia@example.com" /></div></div><SheetFooter><SheetClose render={<Button variant="outline" />}>Cancel</SheetClose><Button>Save changes</Button></SheetFooter>';

export const Route = createFileRoute("/_docs/components/sheet")({ component: SheetPage });

function SheetPage() {
    const [side, setSide] = useState<(typeof sideOptions)[number]>("right");
    const sideProp = side === "right" ? "" : ` side="${side}"`;

    return (
        <ComponentPage
            examples={<SheetExamples />}
            name="Sheet"
            description="Slides a panel in from the edge of the screen."
        >
            <ComponentPlayground
                code={`<Sheet><SheetTrigger render={<Button variant="outline" />}>Edit profile</SheetTrigger><SheetContent${sideProp}>${bodyCode}</SheetContent></Sheet>`}
                controls={
                    <PlaygroundControl
                        label="Side"
                        options={sideOptions}
                        value={side}
                        onChange={setSide}
                    />
                }
            >
                <Sheet>
                    <SheetTrigger render={<Button variant="outline" />}>Edit profile</SheetTrigger>
                    <SheetContent side={side}>
                        <SheetHeader>
                            <SheetTitle>Edit profile</SheetTitle>
                            <SheetDescription>
                                Update how your name and email appear.
                            </SheetDescription>
                        </SheetHeader>
                        <div className="grid gap-4 px-4 md:px-6">
                            <div className="grid gap-1.5">
                                <Label htmlFor="sheet-name">Name</Label>
                                <Input id="sheet-name" defaultValue="Olivia Rhye" />
                            </div>
                            <div className="grid gap-1.5">
                                <Label htmlFor="sheet-email">Email</Label>
                                <Input id="sheet-email" defaultValue="olivia@example.com" />
                            </div>
                        </div>
                        <SheetFooter>
                            <SheetClose render={<Button variant="outline" />}>Cancel</SheetClose>
                            <Button>Save changes</Button>
                        </SheetFooter>
                    </SheetContent>
                </Sheet>
            </ComponentPlayground>
        </ComponentPage>
    );
}
