import { Button as BaseButton } from "@registry/bases/base/ui/button";
import * as BaseDrawer from "@registry/bases/base/ui/drawer";
import { Button as UiSdkButton } from "@registry/bases/ui-sdk/ui/button";
import * as UiSdkDrawer from "@registry/bases/ui-sdk/ui/drawer";
import type { ComponentBase } from "@/configs/componentBases";
import type { DrawerDemo } from "@/hooks/useDrawerDemo";

type DrawerDemoPreviewProps = { demo: DrawerDemo; base: ComponentBase };

function DrawerDemoPreview({ demo, base }: DrawerDemoPreviewProps) {
    const {
        Drawer,
        DrawerClose,
        DrawerContent,
        DrawerDescription,
        DrawerFooter,
        DrawerHeader,
        DrawerTitle,
        DrawerTrigger,
    } = base === "base" ? BaseDrawer : UiSdkDrawer;
    const Button = base === "base" ? BaseButton : UiSdkButton;
    const isVertical = demo.direction === "down" || demo.direction === "up";

    return (
        <Drawer key={demo.direction} swipeDirection={demo.direction} showSwipeHandle={isVertical}>
            <DrawerTrigger render={<Button variant="outline" />}>Share link</DrawerTrigger>
            <DrawerContent>
                <DrawerHeader>
                    <DrawerTitle>Share this project</DrawerTitle>
                    <DrawerDescription>
                        Anyone with the link can view it. Drag the sheet away to close it.
                    </DrawerDescription>
                </DrawerHeader>
                <DrawerFooter>
                    <DrawerClose render={<Button variant="outline" size="xs" />}>
                        Cancel
                    </DrawerClose>
                    <DrawerClose render={<Button size="xs" />}>Copy link</DrawerClose>
                </DrawerFooter>
            </DrawerContent>
        </Drawer>
    );
}

export default DrawerDemoPreview;
