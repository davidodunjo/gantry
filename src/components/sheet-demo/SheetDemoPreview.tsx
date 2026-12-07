import * as BaseButton from "@registry/bases/base/ui/button";
import * as BaseSheet from "@registry/bases/base/ui/sheet";
import * as UiSdkButton from "@registry/bases/ui-sdk/ui/button";
import * as UiSdkSheet from "@registry/bases/ui-sdk/ui/sheet";
import type { ComponentBase } from "@/configs/componentBases";

export const sheetDemoSides = ["right", "left", "top", "bottom"] as const;

type SheetDemoPreviewProps = {
    base: ComponentBase;
    side: (typeof sheetDemoSides)[number];
};

function SheetDemoPreview({ base, side }: SheetDemoPreviewProps) {
    const {
        Sheet,
        SheetClose,
        SheetContent,
        SheetDescription,
        SheetFooter,
        SheetHeader,
        SheetTitle,
        SheetTrigger,
    } = base === "base" ? BaseSheet : UiSdkSheet;
    const { Button } = base === "base" ? BaseButton : UiSdkButton;

    return (
        <Sheet>
            <SheetTrigger render={<Button variant="outline" />}>Edit profile</SheetTrigger>
            <SheetContent side={side}>
                <SheetHeader>
                    <SheetTitle>Edit profile</SheetTitle>
                    <SheetDescription>Update your photo and personal details.</SheetDescription>
                </SheetHeader>
                <div className="flex flex-col gap-4 px-4 text-sm text-secondary-foreground">
                    <p>Your name and photo appear on posts, comments and invites.</p>
                    <p>Changes are saved when you press Save.</p>
                </div>
                <SheetFooter>
                    <SheetClose render={<Button variant="outline" size="xs" />}>Cancel</SheetClose>
                    <SheetClose render={<Button size="xs" />}>Save</SheetClose>
                </SheetFooter>
            </SheetContent>
        </Sheet>
    );
}

export default SheetDemoPreview;
