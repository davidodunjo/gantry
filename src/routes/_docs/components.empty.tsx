import { createFileRoute } from "@tanstack/react-router";
import { Plus, SearchLg } from "@untitledui/icons";
import { useState } from "react";
import EmptyExamples from "@/components/component-examples/EmptyExamples";
import ComponentPlayground from "@/components/component-playground/ComponentPlayground";
import PlaygroundControl from "@/components/component-playground/PlaygroundControl";
import ComponentPage from "@/components/ComponentPage";
import { Button } from "@/components/ui/button";
import {
    Empty,
    EmptyContent,
    EmptyDescription,
    EmptyHeader,
    EmptyMedia,
    EmptyTitle,
} from "@/components/ui/empty";

const mediaOptions = ["icon", "none"] as const;
const actionsOptions = ["two", "one", "none"] as const;

export const Route = createFileRoute("/_docs/components/empty")({ component: EmptyPage });

function EmptyPage() {
    const [media, setMedia] = useState<(typeof mediaOptions)[number]>("icon");
    const [actions, setActions] = useState<(typeof actionsOptions)[number]>("two");
    const mediaCode =
        media === "icon" ? '<EmptyMedia variant="icon"><SearchLg /></EmptyMedia>' : "";
    const clearCode = '<Button variant="outline">Clear search</Button>';
    const newCode = '<Button><Plus data-icon="inline-start" />New project</Button>';
    const actionsCode = {
        two: `<EmptyContent>${clearCode}${newCode}</EmptyContent>`,
        one: `<EmptyContent>${newCode}</EmptyContent>`,
        none: "",
    }[actions];

    return (
        <ComponentPage
            examples={<EmptyExamples />}
            name="Empty"
            description="Explains why there is nothing to show yet."
        >
            <ComponentPlayground
                tall
                code={`<Empty><EmptyHeader>${mediaCode}<EmptyTitle>No projects found</EmptyTitle><EmptyDescription>Nothing matches your search. Try another term.</EmptyDescription></EmptyHeader>${actionsCode}</Empty>`}
                controls={
                    <>
                        <PlaygroundControl
                            label="Media"
                            options={mediaOptions}
                            value={media}
                            onChange={setMedia}
                        />
                        <PlaygroundControl
                            label="Actions"
                            options={actionsOptions}
                            value={actions}
                            onChange={setActions}
                        />
                    </>
                }
            >
                <Empty>
                    <EmptyHeader>
                        {media === "icon" && (
                            <EmptyMedia variant="icon">
                                <SearchLg />
                            </EmptyMedia>
                        )}
                        <EmptyTitle>No projects found</EmptyTitle>
                        <EmptyDescription>
                            Nothing matches your search. Try another term.
                        </EmptyDescription>
                    </EmptyHeader>
                    {actions !== "none" && (
                        <EmptyContent>
                            {actions === "two" && <Button variant="outline">Clear search</Button>}
                            <Button>
                                <Plus data-icon="inline-start" />
                                New project
                            </Button>
                        </EmptyContent>
                    )}
                </Empty>
            </ComponentPlayground>
        </ComponentPage>
    );
}
