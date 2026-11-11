import { LogOut01, Trash01 } from "@untitledui/icons";
import ShowcaseSection from "@/components/component-examples/showcase/ShowcaseSection";
import ShowcaseTile from "@/components/component-examples/showcase/ShowcaseTile";
import ShowcaseTiles from "@/components/component-examples/showcase/ShowcaseTiles";
import {
    AlertDialog,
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

function AlertDialogExamples() {
    return (
        <ShowcaseSection title="In context">
            <ShowcaseTiles columns={1}>
                <ShowcaseTile label="Remove a member" className="p-4 sm:p-6">
                    <div className="flex w-full flex-wrap items-center justify-between gap-3">
                        <div>
                            <p className="text-sm font-medium text-foreground">Lana Steiner</p>
                            <p className="text-sm text-muted-foreground">lana@example.com</p>
                        </div>

                        <AlertDialog>
                            <AlertDialogTrigger render={<Button variant="outline" />}>
                                <Trash01 data-icon="inline-start" />
                                Remove
                            </AlertDialogTrigger>
                            <AlertDialogContent size="md">
                                <AlertDialogHeader>
                                    <AlertDialogMedia>
                                        <Trash01 />
                                    </AlertDialogMedia>
                                    <AlertDialogTitle>Remove Lana Steiner?</AlertDialogTitle>
                                    <AlertDialogDescription>
                                        They lose access to this workspace right away.
                                    </AlertDialogDescription>
                                </AlertDialogHeader>
                                <AlertDialogFooter>
                                    <AlertDialogCancel>Cancel</AlertDialogCancel>
                                    <AlertDialogCancel render={<Button variant="destructive" />}>
                                        Remove member
                                    </AlertDialogCancel>
                                </AlertDialogFooter>
                            </AlertDialogContent>
                        </AlertDialog>
                    </div>
                </ShowcaseTile>

                <ShowcaseTile label="Sign out" className="p-4 sm:p-6">
                    <AlertDialog>
                        <AlertDialogTrigger render={<Button variant="ghost" />}>
                            <LogOut01 data-icon="inline-start" />
                            Sign out
                        </AlertDialogTrigger>
                        <AlertDialogContent>
                            <AlertDialogHeader>
                                <AlertDialogTitle>Sign out of Gantry?</AlertDialogTitle>
                                <AlertDialogDescription>
                                    You will need your password to get back in.
                                </AlertDialogDescription>
                            </AlertDialogHeader>
                            <AlertDialogFooter>
                                <AlertDialogCancel>Stay</AlertDialogCancel>
                                <AlertDialogCancel render={<Button />}>Sign out</AlertDialogCancel>
                            </AlertDialogFooter>
                        </AlertDialogContent>
                    </AlertDialog>
                </ShowcaseTile>
            </ShowcaseTiles>
        </ShowcaseSection>
    );
}

export default AlertDialogExamples;
