import { createFileRoute } from "@tanstack/react-router";
import { Trash01 } from "@untitledui/icons";
import { useState } from "react";
import AlertDialogExamples from "@/components/component-examples/AlertDialogExamples";
import ComponentPlayground from "@/components/component-playground/ComponentPlayground";
import PlaygroundControl from "@/components/component-playground/PlaygroundControl";
import ComponentPage from "@/components/ComponentPage";
import {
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
} from "@/components/ui/alert-dialog";
import { Button } from "@/components/ui/button";

const sizeOptions = ["default", "md"] as const;
const mediaOptions = ["yes", "no"] as const;

const textCode =
    "<AlertDialogTitle>Delete project</AlertDialogTitle><AlertDialogDescription>This deletes the project for good.</AlertDialogDescription></AlertDialogHeader>";

const footerCode =
    '<AlertDialogFooter><AlertDialogCancel>Cancel</AlertDialogCancel><AlertDialogAction variant="destructive">Delete</AlertDialogAction></AlertDialogFooter>';

export const Route = createFileRoute("/_docs/components/alert-dialog")({
    component: AlertDialogPage,
});

function AlertDialogPage() {
    const [size, setSize] = useState<(typeof sizeOptions)[number]>("default");
    const [media, setMedia] = useState<(typeof mediaOptions)[number]>("yes");
    const sizeProp = size === "default" ? "" : ` size="${size}"`;
    const mediaCode = media === "yes" ? "<AlertDialogMedia><Trash01 /></AlertDialogMedia>" : "";

    return (
        <ComponentPage
            examples={<AlertDialogExamples />}
            name="Alert Dialog"
            description="Interrupts to confirm an action that cannot be undone."
        >
            <ComponentPlayground
                code={`<AlertDialog><AlertDialogTrigger render={<Button variant="outline" />}>Delete project</AlertDialogTrigger><AlertDialogContent${sizeProp}><AlertDialogHeader>${mediaCode}${textCode}${footerCode}</AlertDialogContent></AlertDialog>`}
                controls={
                    <>
                        <PlaygroundControl
                            label="Size"
                            options={sizeOptions}
                            value={size}
                            onChange={setSize}
                        />
                        <PlaygroundControl
                            label="Media"
                            options={mediaOptions}
                            value={media}
                            onChange={setMedia}
                        />
                    </>
                }
            >
                <AlertDialog>
                    <AlertDialogTrigger render={<Button variant="outline" />}>
                        Delete project
                    </AlertDialogTrigger>
                    <AlertDialogContent size={size}>
                        <AlertDialogHeader>
                            {media === "yes" && (
                                <AlertDialogMedia>
                                    <Trash01 />
                                </AlertDialogMedia>
                            )}
                            <AlertDialogTitle>Delete project</AlertDialogTitle>
                            <AlertDialogDescription>
                                This deletes the project for good.
                            </AlertDialogDescription>
                        </AlertDialogHeader>
                        <AlertDialogFooter>
                            <AlertDialogCancel>Cancel</AlertDialogCancel>
                            <AlertDialogAction variant="destructive">Delete</AlertDialogAction>
                        </AlertDialogFooter>
                    </AlertDialogContent>
                </AlertDialog>
            </ComponentPlayground>
        </ComponentPage>
    );
}
