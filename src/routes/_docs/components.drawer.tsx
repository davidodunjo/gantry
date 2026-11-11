import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import ComponentPlayground from "@/components/component-playground/ComponentPlayground";
import PlaygroundControl from "@/components/component-playground/PlaygroundControl";
import ComponentPage from "@/components/ComponentPage";
import { Button } from "@/components/ui/button";
import {
    Drawer,
    DrawerClose,
    DrawerContent,
    DrawerDescription,
    DrawerFooter,
    DrawerHeader,
    DrawerTitle,
    DrawerTrigger,
} from "@/components/ui/drawer";

const directionOptions = ["down", "right", "left", "up"] as const;
const handleOptions = ["hidden", "shown"] as const;

export const Route = createFileRoute("/_docs/components/drawer")({ component: DrawerPage });

function DrawerPage() {
    const [direction, setDirection] = useState<(typeof directionOptions)[number]>("down");
    const [handle, setHandle] = useState<(typeof handleOptions)[number]>("shown");
    const directionProp = direction === "down" ? "" : ` swipeDirection="${direction}"`;
    const handleProp = handle === "shown" ? " showSwipeHandle" : "";

    return (
        <ComponentPage name="Drawer" description="Slides a panel in that can be swiped away.">
            <ComponentPlayground
                code={`<Drawer${directionProp}${handleProp}><DrawerTrigger render={<Button variant="outline" />}>Open drawer</DrawerTrigger><DrawerContent><DrawerHeader><DrawerTitle>Move goal</DrawerTitle><DrawerDescription>Set your daily activity goal.</DrawerDescription></DrawerHeader><DrawerFooter><DrawerClose render={<Button />}>Done</DrawerClose></DrawerFooter></DrawerContent></Drawer>`}
                controls={
                    <>
                        <PlaygroundControl
                            label="Swipe direction"
                            options={directionOptions}
                            value={direction}
                            onChange={setDirection}
                        />
                        <PlaygroundControl
                            label="Handle"
                            options={handleOptions}
                            value={handle}
                            onChange={setHandle}
                        />
                    </>
                }
            >
                <Drawer swipeDirection={direction} showSwipeHandle={handle === "shown"}>
                    <DrawerTrigger render={<Button variant="outline" />}>Open drawer</DrawerTrigger>
                    <DrawerContent>
                        <DrawerHeader>
                            <DrawerTitle>Move goal</DrawerTitle>
                            <DrawerDescription>Set your daily activity goal.</DrawerDescription>
                        </DrawerHeader>
                        <DrawerFooter>
                            <DrawerClose render={<Button />}>Done</DrawerClose>
                        </DrawerFooter>
                    </DrawerContent>
                </Drawer>
            </ComponentPlayground>
        </ComponentPage>
    );
}
