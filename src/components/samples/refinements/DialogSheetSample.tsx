import {
    AlertDialog,
    AlertDialogAction,
    AlertDialogCancel,
    AlertDialogContent,
    AlertDialogDescription,
    AlertDialogFooter,
    AlertDialogHeader,
    AlertDialogTitle,
    AlertDialogTrigger,
} from "@registry/bases/ui-sdk/ui/alert-dialog";
import { Button } from "@registry/bases/ui-sdk/ui/button";
import {
    Dialog,
    DialogClose,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from "@registry/bases/ui-sdk/ui/dialog";
import { useState } from "react";
import SampleSection from "@/components/samples/duet/SampleSection";
import SampleStage from "@/components/samples/refinements/SampleStage";
import SampleSwitch from "@/components/samples/refinements/SampleSwitch";
import useDragToClose from "@/components/samples/refinements/useDragToClose";
import { cn } from "@/lib/utils";

const phoneQuery = "(max-width: 639px)";

// Below 640px the dialog docks to the bottom edge as a sheet with a grab handle, slides up instead
// of scaling in, and follows a downward swipe. Desktop keeps the centred dialog.
const phoneSheetClassName =
    "max-sm:bottom-0 max-sm:w-full max-sm:max-h-[calc(100dvh-24px)] max-sm:touch-none max-sm:rounded-b-none max-sm:rounded-t-2xl max-sm:pt-3 max-sm:pb-[max(16px,env(safe-area-inset-bottom))] max-sm:transition-[opacity,translate] max-sm:data-starting-style:translate-y-full max-sm:data-starting-style:scale-100 max-sm:data-starting-style:opacity-100 max-sm:data-ending-style:translate-y-full max-sm:data-ending-style:scale-100 max-sm:data-ending-style:opacity-100";

function DialogSheetSample() {
    const [isPhoneSheet, setIsPhoneSheet] = useState(true);
    const [isCancelFirst, setIsCancelFirst] = useState(true);
    const [isDialogOpen, setIsDialogOpen] = useState(false);
    const [status, setStatus] = useState("");
    const drag = useDragToClose({
        direction: "down",
        onClose: () => setIsDialogOpen(false),
        isEnabled: () => isPhoneSheet && window.matchMedia(phoneQuery).matches,
    });

    return (
        <SampleSection
            title="3. Dialog and Alert Dialog: thumb-first, safe by default"
            bet="On phones a dialog is a bottom sheet you swipe away; an alert dialog focuses Cancel, so Enter never confirms a destructive action by accident."
        >
            <SampleStage
                controls={
                    <>
                        <SampleSwitch
                            label="Bottom sheet on phones"
                            checked={isPhoneSheet}
                            onCheckedChange={setIsPhoneSheet}
                        />
                        <SampleSwitch
                            label="Cancel takes focus"
                            checked={isCancelFirst}
                            onCheckedChange={setIsCancelFirst}
                        />
                    </>
                }
                status={
                    status ||
                    "The sheet shows below 640px wide. Open the alert dialog and press Enter."
                }
            >
                <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
                    <DialogTrigger render={<Button variant="outline" />}>
                        Edit profile
                    </DialogTrigger>
                    <DialogContent
                        className={cn(isPhoneSheet && phoneSheetClassName)}
                        showCloseButton={!isPhoneSheet}
                        {...drag}
                    >
                        {isPhoneSheet && (
                            <div
                                aria-hidden="true"
                                className="mx-auto h-1 w-9 shrink-0 rounded-full bg-input sm:hidden"
                            />
                        )}
                        <DialogHeader>
                            <DialogTitle>Edit profile</DialogTitle>
                            <DialogDescription>
                                Swipe down to close on a phone, fast or far.
                            </DialogDescription>
                        </DialogHeader>
                        <DialogFooter>
                            <DialogClose render={<Button variant="outline" size="xs" />}>
                                Cancel
                            </DialogClose>
                            <DialogClose render={<Button size="xs" />}>Save</DialogClose>
                        </DialogFooter>
                    </DialogContent>
                </Dialog>

                <AlertDialog>
                    <AlertDialogTrigger render={<Button variant="destructive" />}>
                        Delete project
                    </AlertDialogTrigger>
                    <AlertDialogContent
                        initialFocus={
                            isCancelFirst ? "[data-initial-focus]" : "[data-destructive-action]"
                        }
                    >
                        <AlertDialogHeader>
                            <AlertDialogTitle>Delete Atlas?</AlertDialogTitle>
                            <AlertDialogDescription>
                                Its 24 components and history go for good.
                            </AlertDialogDescription>
                        </AlertDialogHeader>
                        <AlertDialogFooter>
                            <AlertDialogCancel
                                data-initial-focus
                                onClick={() => setStatus("Cancelled. Nothing was deleted.")}
                            >
                                Cancel
                            </AlertDialogCancel>
                            <AlertDialogAction
                                data-destructive-action
                                variant="destructive"
                                onClick={() => setStatus("Deleted Atlas.")}
                            >
                                Delete
                            </AlertDialogAction>
                        </AlertDialogFooter>
                    </AlertDialogContent>
                </AlertDialog>
            </SampleStage>
        </SampleSection>
    );
}

export default DialogSheetSample;
