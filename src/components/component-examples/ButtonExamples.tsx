import { Check, Download01, Plus, Trash01, UploadCloud02 } from "@untitledui/icons";
import { useState } from "react";
import ShowcaseSection from "@/components/component-examples/showcase/ShowcaseSection";
import ShowcaseTile from "@/components/component-examples/showcase/ShowcaseTile";
import ShowcaseTiles from "@/components/component-examples/showcase/ShowcaseTiles";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Spinner } from "@/components/ui/spinner";

function ButtonExamples() {
    const [saveState, setSaveState] = useState<"idle" | "saving" | "saved">("idle");

    function handleSave() {
        setSaveState("saving");
        setTimeout(() => setSaveState("saved"), 1200);
        setTimeout(() => setSaveState("idle"), 3000);
    }

    return (
        <ShowcaseSection title="In context">
            <ShowcaseTiles columns={1}>
                <ShowcaseTile label="Page header" className="p-4 sm:p-6">
                    <div className="flex w-full flex-wrap items-center justify-between gap-4">
                        <div>
                            <p className="flex items-center gap-2 text-lg font-medium text-foreground">
                                Team members
                                <Badge variant="outline">22 users</Badge>
                            </p>
                            <p className="text-sm text-muted-foreground">
                                Manage who can access this workspace.
                            </p>
                        </div>

                        <div className="flex gap-3">
                            <Button variant="outline">
                                <UploadCloud02 data-icon="inline-start" />
                                Import
                            </Button>
                            <Button>
                                <Plus data-icon="inline-start" />
                                Add member
                            </Button>
                        </div>
                    </div>
                </ShowcaseTile>

                <ShowcaseTile label="Press save" className="p-4 sm:p-6">
                    <div className="flex w-full flex-wrap items-center justify-between gap-3 rounded-xl bg-background px-4 py-3 ring-1 ring-border ring-inset">
                        <p className="text-sm text-foreground/80">You have unsaved changes.</p>

                        <div className="flex gap-2">
                            <Button variant="ghost" disabled={saveState !== "idle"}>
                                Discard
                            </Button>
                            <Button disabled={saveState === "saving"} onClick={handleSave}>
                                {saveState === "saving" && (
                                    <Spinner data-icon="inline-start" className="text-current" />
                                )}
                                {saveState === "saved" && <Check data-icon="inline-start" />}
                                {saveState === "idle" && "Save changes"}
                                {saveState === "saving" && "Saving"}
                                {saveState === "saved" && "Saved"}
                            </Button>
                        </div>
                    </div>
                </ShowcaseTile>

                <ShowcaseTile label="File row" className="p-4 sm:p-6">
                    <div className="flex w-full items-center justify-between gap-3">
                        <div className="min-w-0">
                            <p className="truncate text-sm font-medium text-foreground">
                                Q3-financial-report.pdf
                            </p>
                            <p className="text-sm text-muted-foreground">2.4 MB</p>
                        </div>

                        <div className="flex shrink-0 gap-1">
                            <Button variant="ghost" size="icon" aria-label="Download report">
                                <Download01 />
                            </Button>
                            <Button variant="ghost" size="icon" aria-label="Delete report">
                                <Trash01 />
                            </Button>
                        </div>
                    </div>
                </ShowcaseTile>
            </ShowcaseTiles>
        </ShowcaseSection>
    );
}

export default ButtonExamples;
