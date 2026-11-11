import { Mail01, Trash01, UserPlus01 } from "@untitledui/icons";
import { useState } from "react";
import ShowcaseSection from "@/components/component-examples/showcase/ShowcaseSection";
import ShowcaseTile from "@/components/component-examples/showcase/ShowcaseTile";
import ShowcaseTiles from "@/components/component-examples/showcase/ShowcaseTiles";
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
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";

const projectName = "Marketing site";

function DialogExamples() {
    const [typedProjectName, setTypedProjectName] = useState("");
    const [isDeleteOpen, setIsDeleteOpen] = useState(false);

    function handleDeleteOpenChange(open: boolean) {
        setIsDeleteOpen(open);
        setTypedProjectName("");
    }

    return (
        <ShowcaseSection title="In context">
            <ShowcaseTiles columns={1}>
                <ShowcaseTile label="Confirm a delete by typing the name" className="p-4 sm:p-6">
                    <div className="flex w-full flex-wrap items-center justify-between gap-3">
                        <div>
                            <p className="text-sm font-medium text-foreground">Delete project</p>
                            <p className="text-sm text-muted-foreground">
                                This removes {projectName} for everyone.
                            </p>
                        </div>

                        <Dialog open={isDeleteOpen} onOpenChange={handleDeleteOpenChange}>
                            <DialogTrigger render={<Button variant="destructive" />}>
                                <Trash01 data-icon="inline-start" />
                                Delete
                            </DialogTrigger>
                            <DialogContent>
                                <DialogHeader>
                                    <DialogTitle>Delete {projectName}?</DialogTitle>
                                    <DialogDescription>
                                        This deletes the project and its 128 files. It cannot be
                                        undone.
                                    </DialogDescription>
                                </DialogHeader>
                                <div className="grid gap-1.5">
                                    <Label htmlFor="confirm-project">
                                        Type “{projectName}” to confirm
                                    </Label>
                                    <Input
                                        id="confirm-project"
                                        autoComplete="off"
                                        value={typedProjectName}
                                        onChange={(event) =>
                                            setTypedProjectName(event.target.value)
                                        }
                                    />
                                </div>
                                <DialogFooter>
                                    <DialogClose render={<Button variant="outline" size="md" />}>
                                        Cancel
                                    </DialogClose>
                                    <Button
                                        variant="destructive"
                                        size="md"
                                        disabled={typedProjectName !== projectName}
                                        onClick={() => handleDeleteOpenChange(false)}
                                    >
                                        Delete project
                                    </Button>
                                </DialogFooter>
                            </DialogContent>
                        </Dialog>
                    </div>
                </ShowcaseTile>

                <ShowcaseTile label="Invite teammates" className="p-4 sm:p-6">
                    <Dialog>
                        <DialogTrigger render={<Button />}>
                            <UserPlus01 data-icon="inline-start" />
                            Invite teammates
                        </DialogTrigger>
                        <DialogContent>
                            <DialogHeader>
                                <DialogTitle>Invite teammates</DialogTitle>
                                <DialogDescription>
                                    They get an email with a link to join.
                                </DialogDescription>
                            </DialogHeader>
                            <div className="grid gap-4">
                                <div className="grid gap-1.5">
                                    <Label htmlFor="invite-address">Email</Label>
                                    <Input
                                        id="invite-address"
                                        type="email"
                                        placeholder="name@company.com"
                                    />
                                </div>
                                <div className="grid gap-1.5">
                                    <Label htmlFor="invite-role">Role</Label>
                                    <Select defaultValue="Editor">
                                        <SelectTrigger id="invite-role">
                                            <SelectValue />
                                        </SelectTrigger>
                                        <SelectContent>
                                            <SelectItem value="Viewer">Viewer</SelectItem>
                                            <SelectItem value="Editor">Editor</SelectItem>
                                            <SelectItem value="Admin">Admin</SelectItem>
                                        </SelectContent>
                                    </Select>
                                </div>
                            </div>
                            <DialogFooter>
                                <DialogClose render={<Button variant="outline" size="md" />}>
                                    Cancel
                                </DialogClose>
                                <DialogClose render={<Button size="md" />}>Send invite</DialogClose>
                            </DialogFooter>
                        </DialogContent>
                    </Dialog>
                </ShowcaseTile>

                <ShowcaseTile label="Send feedback" className="p-4 sm:p-6">
                    <Dialog>
                        <DialogTrigger render={<Button variant="outline" />}>
                            <Mail01 data-icon="inline-start" />
                            Send feedback
                        </DialogTrigger>
                        <DialogContent>
                            <DialogHeader>
                                <DialogTitle>Send feedback</DialogTitle>
                                <DialogDescription>
                                    Tell us what would make this better.
                                </DialogDescription>
                            </DialogHeader>
                            <Textarea
                                aria-label="Feedback"
                                placeholder="What's on your mind?"
                                rows={4}
                            />
                            <DialogFooter>
                                <DialogClose render={<Button size="md" />}>Send</DialogClose>
                            </DialogFooter>
                        </DialogContent>
                    </Dialog>
                </ShowcaseTile>
            </ShowcaseTiles>
        </ShowcaseSection>
    );
}

export default DialogExamples;
