import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import ComponentPlayground from "@/components/component-playground/ComponentPlayground";
import PlaygroundControl from "@/components/component-playground/PlaygroundControl";
import ComponentPage from "@/components/ComponentPage";
import { ResizableHandle, ResizablePanel, ResizablePanelGroup } from "@/components/ui/resizable";

const layoutOptions = ["horizontal", "vertical", "nested"] as const;
const handleOptions = ["grip", "line"] as const;

const groupClassName = "h-56 w-96 max-w-full rounded-xl bg-card ring-1 ring-border";
const paneClassName = "flex h-full items-center justify-center p-6 text-sm text-muted-foreground";

export const Route = createFileRoute("/_docs/components/resizable")({ component: ResizablePage });

function ResizablePage() {
    const [layout, setLayout] = useState<(typeof layoutOptions)[number]>("horizontal");
    const [handle, setHandle] = useState<(typeof handleOptions)[number]>("grip");
    const withHandle = handle === "grip";
    const handleCode = withHandle ? "<ResizableHandle withHandle />" : "<ResizableHandle />";
    const pane = (label: string) => `<div className="${paneClassName}">${label}</div>`;
    const code = {
        horizontal: `<ResizablePanelGroup className="${groupClassName}"><ResizablePanel defaultSize="40%">${pane("Sidebar")}</ResizablePanel>${handleCode}<ResizablePanel defaultSize="60%">${pane("Content")}</ResizablePanel></ResizablePanelGroup>`,
        vertical: `<ResizablePanelGroup orientation="vertical" className="${groupClassName}"><ResizablePanel defaultSize="30%">${pane("Header")}</ResizablePanel>${handleCode}<ResizablePanel defaultSize="70%">${pane("Content")}</ResizablePanel></ResizablePanelGroup>`,
        nested: `<ResizablePanelGroup className="${groupClassName}"><ResizablePanel defaultSize="40%">${pane("Sidebar")}</ResizablePanel>${handleCode}<ResizablePanel defaultSize="60%"><ResizablePanelGroup orientation="vertical"><ResizablePanel defaultSize="50%">${pane("Editor")}</ResizablePanel>${handleCode}<ResizablePanel defaultSize="50%">${pane("Terminal")}</ResizablePanel></ResizablePanelGroup></ResizablePanel></ResizablePanelGroup>`,
    }[layout];
    const stage = {
        horizontal: (
            <ResizablePanelGroup className={groupClassName}>
                <ResizablePanel defaultSize="40%">
                    <div className={paneClassName}>Sidebar</div>
                </ResizablePanel>
                <ResizableHandle withHandle={withHandle} />
                <ResizablePanel defaultSize="60%">
                    <div className={paneClassName}>Content</div>
                </ResizablePanel>
            </ResizablePanelGroup>
        ),
        vertical: (
            <ResizablePanelGroup orientation="vertical" className={groupClassName}>
                <ResizablePanel defaultSize="30%">
                    <div className={paneClassName}>Header</div>
                </ResizablePanel>
                <ResizableHandle withHandle={withHandle} />
                <ResizablePanel defaultSize="70%">
                    <div className={paneClassName}>Content</div>
                </ResizablePanel>
            </ResizablePanelGroup>
        ),
        nested: (
            <ResizablePanelGroup className={groupClassName}>
                <ResizablePanel defaultSize="40%">
                    <div className={paneClassName}>Sidebar</div>
                </ResizablePanel>
                <ResizableHandle withHandle={withHandle} />
                <ResizablePanel defaultSize="60%">
                    <ResizablePanelGroup orientation="vertical">
                        <ResizablePanel defaultSize="50%">
                            <div className={paneClassName}>Editor</div>
                        </ResizablePanel>
                        <ResizableHandle withHandle={withHandle} />
                        <ResizablePanel defaultSize="50%">
                            <div className={paneClassName}>Terminal</div>
                        </ResizablePanel>
                    </ResizablePanelGroup>
                </ResizablePanel>
            </ResizablePanelGroup>
        ),
    }[layout];

    return (
        <ComponentPage name="Resizable" description="Splits a space into panels people can resize.">
            <ComponentPlayground
                code={code}
                controls={
                    <>
                        <PlaygroundControl
                            label="Layout"
                            options={layoutOptions}
                            value={layout}
                            onChange={setLayout}
                        />
                        <PlaygroundControl
                            label="Handle"
                            options={handleOptions}
                            value={handle}
                            onChange={setHandle}
                        />
                    </>
                }
            >
                {stage}
            </ComponentPlayground>
        </ComponentPage>
    );
}
