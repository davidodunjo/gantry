import { useState } from "react";
import ShowcaseSection from "@/components/component-examples/showcase/ShowcaseSection";
import ShowcaseTile from "@/components/component-examples/showcase/ShowcaseTile";
import ShowcaseTiles from "@/components/component-examples/showcase/ShowcaseTiles";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";

const notificationOptions = [
    { id: "comments", title: "Comments", description: "When someone replies to you." },
    { id: "mentions", title: "Mentions", description: "When someone tags you." },
    { id: "reminders", title: "Reminders", description: "Before a task is due." },
];

const taskNames = ["Review the brief", "Update pricing copy", "Publish changelog"];

function CheckboxExamples() {
    const [completedTasks, setCompletedTasks] = useState([taskNames[0]]);
    const allCompleted = completedTasks.length === taskNames.length;

    function handleToggleTask(taskName: string, checked: boolean) {
        setCompletedTasks((tasks) =>
            checked ? [...tasks, taskName] : tasks.filter((task) => task !== taskName),
        );
    }

    return (
        <ShowcaseSection title="In context">
            <ShowcaseTiles columns={1}>
                <ShowcaseTile label="Notification settings" className="p-4 sm:p-6">
                    <div className="grid w-full gap-4">
                        {notificationOptions.map((notificationOption) => (
                            <div key={notificationOption.id} className="flex gap-2.5">
                                <Checkbox
                                    id={notificationOption.id}
                                    defaultChecked={notificationOption.id !== "reminders"}
                                    className="mt-0.5"
                                />
                                <div>
                                    <Label htmlFor={notificationOption.id}>
                                        {notificationOption.title}
                                    </Label>
                                    <p className="text-sm text-muted-foreground">
                                        {notificationOption.description}
                                    </p>
                                </div>
                            </div>
                        ))}
                    </div>
                </ShowcaseTile>

                <ShowcaseTile label="Task list" className="p-4 sm:p-6">
                    <div className="w-full">
                        <p className="mb-3 text-sm text-muted-foreground">
                            {allCompleted
                                ? "All tasks done"
                                : `${completedTasks.length} of ${taskNames.length} done`}
                        </p>
                        <div className="grid gap-3">
                            {taskNames.map((taskName) => (
                                <div key={taskName} className="flex items-center gap-2.5">
                                    <Checkbox
                                        id={taskName}
                                        checked={completedTasks.includes(taskName)}
                                        onCheckedChange={(checked) =>
                                            handleToggleTask(taskName, checked)
                                        }
                                    />
                                    <Label
                                        htmlFor={taskName}
                                        className={
                                            completedTasks.includes(taskName)
                                                ? "text-muted-foreground line-through"
                                                : undefined
                                        }
                                    >
                                        {taskName}
                                    </Label>
                                </div>
                            ))}
                        </div>
                    </div>
                </ShowcaseTile>

                <ShowcaseTile label="Sign up" className="p-4 sm:p-6">
                    <div className="flex w-full flex-wrap items-center justify-between gap-3">
                        <div className="flex items-center gap-2.5">
                            <Checkbox id="accept-terms" />
                            <Label htmlFor="accept-terms">I agree to the terms</Label>
                        </div>
                        <Button>Create account</Button>
                    </div>
                </ShowcaseTile>
            </ShowcaseTiles>
        </ShowcaseSection>
    );
}

export default CheckboxExamples;
