import { createFileRoute } from "@tanstack/react-router";
import { Copy01, Edit01, Trash01 } from "@untitledui/icons";
import { type ReactNode, useState } from "react";
import ComponentPlayground from "@/components/component-playground/ComponentPlayground";
import PlaygroundControl from "@/components/component-playground/PlaygroundControl";
import ComponentPage from "@/components/ComponentPage";
import {
    ContextMenu,
    ContextMenuCheckboxItem,
    ContextMenuContent,
    ContextMenuGroup,
    ContextMenuItem,
    ContextMenuLabel,
    ContextMenuSeparator,
    ContextMenuShortcut,
    ContextMenuSub,
    ContextMenuSubContent,
    ContextMenuSubTrigger,
    ContextMenuTrigger,
} from "@/components/ui/context-menu";

const contentOptions = ["simple", "icons", "checkboxes"] as const;
const triggerClassName =
    "flex h-36 w-64 max-w-full items-center justify-center rounded-xl border border-dashed border-input text-sm text-muted-foreground";

const contentExamples: Record<
    (typeof contentOptions)[number],
    { code: string; preview: ReactNode }
> = {
    simple: {
        code: "<ContextMenuItem>Back<ContextMenuShortcut>⌘[</ContextMenuShortcut></ContextMenuItem><ContextMenuItem>Reload<ContextMenuShortcut>⌘R</ContextMenuShortcut></ContextMenuItem><ContextMenuSeparator /><ContextMenuSub><ContextMenuSubTrigger>More tools</ContextMenuSubTrigger><ContextMenuSubContent><ContextMenuItem>Save page</ContextMenuItem><ContextMenuItem>Developer tools</ContextMenuItem></ContextMenuSubContent></ContextMenuSub>",
        preview: (
            <>
                <ContextMenuItem>
                    Back<ContextMenuShortcut>⌘[</ContextMenuShortcut>
                </ContextMenuItem>
                <ContextMenuItem>
                    Reload<ContextMenuShortcut>⌘R</ContextMenuShortcut>
                </ContextMenuItem>
                <ContextMenuSeparator />
                <ContextMenuSub>
                    <ContextMenuSubTrigger>More tools</ContextMenuSubTrigger>
                    <ContextMenuSubContent>
                        <ContextMenuItem>Save page</ContextMenuItem>
                        <ContextMenuItem>Developer tools</ContextMenuItem>
                    </ContextMenuSubContent>
                </ContextMenuSub>
            </>
        ),
    },
    icons: {
        code: '<ContextMenuItem><Edit01 />Rename</ContextMenuItem><ContextMenuItem><Copy01 />Duplicate</ContextMenuItem><ContextMenuSeparator /><ContextMenuItem variant="destructive"><Trash01 />Delete</ContextMenuItem>',
        preview: (
            <>
                <ContextMenuItem>
                    <Edit01 />
                    Rename
                </ContextMenuItem>
                <ContextMenuItem>
                    <Copy01 />
                    Duplicate
                </ContextMenuItem>
                <ContextMenuSeparator />
                <ContextMenuItem variant="destructive">
                    <Trash01 />
                    Delete
                </ContextMenuItem>
            </>
        ),
    },
    checkboxes: {
        code: "<ContextMenuGroup><ContextMenuLabel inset>View</ContextMenuLabel><ContextMenuCheckboxItem defaultChecked>Show grid</ContextMenuCheckboxItem><ContextMenuCheckboxItem>Show rulers</ContextMenuCheckboxItem></ContextMenuGroup>",
        preview: (
            <ContextMenuGroup>
                <ContextMenuLabel inset>View</ContextMenuLabel>
                <ContextMenuCheckboxItem defaultChecked>Show grid</ContextMenuCheckboxItem>
                <ContextMenuCheckboxItem>Show rulers</ContextMenuCheckboxItem>
            </ContextMenuGroup>
        ),
    },
};

export const Route = createFileRoute("/_docs/components/context-menu")({
    component: ContextMenuPage,
});

function ContextMenuPage() {
    const [content, setContent] = useState<(typeof contentOptions)[number]>("simple");
    const contentExample = contentExamples[content];

    return (
        <ComponentPage
            name="Context Menu"
            description="Shows actions on right-click or long-press."
        >
            <ComponentPlayground
                code={`<ContextMenu><ContextMenuTrigger className="${triggerClassName}">Right-click here</ContextMenuTrigger><ContextMenuContent>${contentExample.code}</ContextMenuContent></ContextMenu>`}
                controls={
                    <PlaygroundControl
                        label="Content"
                        options={contentOptions}
                        value={content}
                        onChange={setContent}
                    />
                }
            >
                <ContextMenu>
                    <ContextMenuTrigger className={triggerClassName}>
                        Right-click here
                    </ContextMenuTrigger>
                    <ContextMenuContent>{contentExample.preview}</ContextMenuContent>
                </ContextMenu>
            </ComponentPlayground>
        </ComponentPage>
    );
}
