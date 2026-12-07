import * as BaseButton from "@registry/bases/base/ui/button";
import * as BaseDialog from "@registry/bases/base/ui/dialog";
import * as UiSdkButton from "@registry/bases/ui-sdk/ui/button";
import * as UiSdkDialog from "@registry/bases/ui-sdk/ui/dialog";
import type { ComponentBase } from "@/configs/componentBases";

export const dialogDemoFooters = ["actions", "none"] as const;
export const dialogDemoCloseButtons = ["shown", "hidden"] as const;

type DialogDemoPreviewProps = {
    base: ComponentBase;
    footer: (typeof dialogDemoFooters)[number];
    closeButton: (typeof dialogDemoCloseButtons)[number];
};

function DialogDemoPreview({ base, footer, closeButton }: DialogDemoPreviewProps) {
    const {
        Dialog,
        DialogClose,
        DialogContent,
        DialogDescription,
        DialogFooter,
        DialogHeader,
        DialogTitle,
        DialogTrigger,
    } = base === "base" ? BaseDialog : UiSdkDialog;
    const { Button } = base === "base" ? BaseButton : UiSdkButton;

    return (
        <Dialog>
            <DialogTrigger render={<Button variant="outline" />}>Publish post</DialogTrigger>
            <DialogContent showCloseButton={closeButton === "shown"}>
                <DialogHeader>
                    <DialogTitle>Publish this post?</DialogTitle>
                    <DialogDescription>
                        Your team and subscribers will see it straight away. You can unpublish it
                        later.
                    </DialogDescription>
                </DialogHeader>
                {footer === "actions" && (
                    <DialogFooter>
                        <DialogClose render={<Button variant="outline" size="xs" />}>
                            Cancel
                        </DialogClose>
                        <DialogClose render={<Button size="xs" />}>Publish</DialogClose>
                    </DialogFooter>
                )}
            </DialogContent>
        </Dialog>
    );
}

export default DialogDemoPreview;
