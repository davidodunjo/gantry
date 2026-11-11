import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import DialogExamples from "@/components/component-examples/DialogExamples";
import ComponentPlayground from "@/components/component-playground/ComponentPlayground";
import PlaygroundControl from "@/components/component-playground/PlaygroundControl";
import ComponentPage from "@/components/ComponentPage";
import { Button } from "@/components/ui/button";
import {
    Dialog,
    DialogClose,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

const contentOptions = ["confirm", "form"] as const;
const closeOptions = ["yes", "no"] as const;

const confirmCode =
    '<DialogHeader><DialogTitle>Delete project</DialogTitle><DialogDescription>This deletes the project and its files.</DialogDescription></DialogHeader><DialogFooter><DialogClose render={<Button variant="outline" />}>Cancel</DialogClose><Button variant="destructive">Delete</Button></DialogFooter>';

const formCode =
    '<DialogHeader><DialogTitle>Edit profile</DialogTitle><DialogDescription>Update how your name and email appear.</DialogDescription></DialogHeader><div className="grid gap-4"><div className="grid gap-1.5"><Label htmlFor="name">Name</Label><Input id="name" defaultValue="Olivia Rhye" /></div><div className="grid gap-1.5"><Label htmlFor="email">Email</Label><Input id="email" defaultValue="olivia@example.com" /></div></div><DialogFooter><DialogClose render={<Button variant="outline" />}>Cancel</DialogClose><Button>Save changes</Button></DialogFooter>';

export const Route = createFileRoute("/_docs/components/dialog")({ component: DialogPage });

function DialogPage() {
    const [content, setContent] = useState<(typeof contentOptions)[number]>("confirm");
    const [close, setClose] = useState<(typeof closeOptions)[number]>("yes");
    const triggerLabel = content === "confirm" ? "Delete project" : "Edit profile";
    const closeProp = close === "yes" ? "" : " showCloseButton={false}";

    return (
        <ComponentPage
            examples={<DialogExamples />}
            name="Dialog"
            description="Asks for a decision in a window over the page."
        >
            <ComponentPlayground
                code={`<Dialog><DialogTrigger render={<Button variant="outline" />}>${triggerLabel}</DialogTrigger><DialogContent${closeProp}>${content === "confirm" ? confirmCode : formCode}</DialogContent></Dialog>`}
                controls={
                    <>
                        <PlaygroundControl
                            label="Content"
                            options={contentOptions}
                            value={content}
                            onChange={setContent}
                        />
                        <PlaygroundControl
                            label="Close button"
                            options={closeOptions}
                            value={close}
                            onChange={setClose}
                        />
                    </>
                }
            >
                <Dialog>
                    <DialogTrigger render={<Button variant="outline" />}>
                        {triggerLabel}
                    </DialogTrigger>
                    <DialogContent showCloseButton={close === "yes"}>
                        {content === "confirm" ? (
                            <>
                                <DialogHeader>
                                    <DialogTitle>Delete project</DialogTitle>
                                    <DialogDescription>
                                        This deletes the project and its files.
                                    </DialogDescription>
                                </DialogHeader>
                                <DialogFooter>
                                    <DialogClose render={<Button variant="outline" />}>
                                        Cancel
                                    </DialogClose>
                                    <Button variant="destructive">Delete</Button>
                                </DialogFooter>
                            </>
                        ) : (
                            <>
                                <DialogHeader>
                                    <DialogTitle>Edit profile</DialogTitle>
                                    <DialogDescription>
                                        Update how your name and email appear.
                                    </DialogDescription>
                                </DialogHeader>
                                <div className="grid gap-4">
                                    <div className="grid gap-1.5">
                                        <Label htmlFor="name">Name</Label>
                                        <Input id="name" defaultValue="Olivia Rhye" />
                                    </div>
                                    <div className="grid gap-1.5">
                                        <Label htmlFor="email">Email</Label>
                                        <Input id="email" defaultValue="olivia@example.com" />
                                    </div>
                                </div>
                                <DialogFooter>
                                    <DialogClose render={<Button variant="outline" />}>
                                        Cancel
                                    </DialogClose>
                                    <Button>Save changes</Button>
                                </DialogFooter>
                            </>
                        )}
                    </DialogContent>
                </Dialog>
            </ComponentPlayground>
        </ComponentPage>
    );
}
