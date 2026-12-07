import * as BaseAlertDialog from "@registry/bases/base/ui/alert-dialog";
import { Button as BaseButton } from "@registry/bases/base/ui/button";
import * as UiSdkAlertDialog from "@registry/bases/ui-sdk/ui/alert-dialog";
import { Button as UiSdkButton } from "@registry/bases/ui-sdk/ui/button";
import { Trash01 } from "@untitledui/icons";
import type { ComponentBase } from "@/configs/componentBases";

type AlertDialogDemoPreviewProps = { base: ComponentBase };

// Untitled UI's destructive stacked modal.
function AlertDialogDemoPreview({ base }: AlertDialogDemoPreviewProps) {
    const {
        AlertDialog,
        AlertDialogAction,
        AlertDialogCancel,
        AlertDialogContent,
        AlertDialogDescription,
        AlertDialogFooter,
        AlertDialogHeader,
        AlertDialogMedia,
        AlertDialogTitle,
        AlertDialogTrigger,
    } = base === "base" ? BaseAlertDialog : UiSdkAlertDialog;
    const Button = base === "base" ? BaseButton : UiSdkButton;

    return (
        <AlertDialog>
            <AlertDialogTrigger render={<Button variant="outline" />}>
                Delete post
            </AlertDialogTrigger>
            <AlertDialogContent>
                <AlertDialogHeader>
                    <AlertDialogMedia variant="destructive">
                        <Trash01 />
                    </AlertDialogMedia>
                    <AlertDialogTitle>Delete blog post</AlertDialogTitle>
                    <AlertDialogDescription>
                        Are you sure you want to delete this post? This action cannot be undone.
                    </AlertDialogDescription>
                </AlertDialogHeader>
                <AlertDialogFooter>
                    <AlertDialogCancel>Cancel</AlertDialogCancel>
                    <AlertDialogAction variant="destructive">Delete</AlertDialogAction>
                </AlertDialogFooter>
            </AlertDialogContent>
        </AlertDialog>
    );
}

export default AlertDialogDemoPreview;
