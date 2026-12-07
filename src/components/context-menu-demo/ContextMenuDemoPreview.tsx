import * as BaseContextMenu from "@registry/bases/base/ui/context-menu";
import * as UiSdkContextMenu from "@registry/bases/ui-sdk/ui/context-menu";
import type { ComponentBase } from "@/configs/componentBases";

type ContextMenuDemoPreviewProps = { base: ComponentBase };

// Untitled UI's context menu example: a dashed area that opens the menu at the pointer.
function ContextMenuDemoPreview({ base }: ContextMenuDemoPreviewProps) {
    const {
        ContextMenu,
        ContextMenuContent,
        ContextMenuGroup,
        ContextMenuItem,
        ContextMenuSeparator,
        ContextMenuShortcut,
        ContextMenuSub,
        ContextMenuSubContent,
        ContextMenuSubTrigger,
        ContextMenuTrigger,
    } = base === "base" ? BaseContextMenu : UiSdkContextMenu;

    return (
        <ContextMenu>
            <ContextMenuTrigger className="flex h-40 w-80 max-w-full items-center justify-center rounded-xl border border-dashed bg-background px-6 text-center text-sm text-muted-foreground">
                Right-click anywhere in this area
            </ContextMenuTrigger>
            <ContextMenuContent>
                <ContextMenuGroup>
                    <ContextMenuItem>
                        Cut
                        <ContextMenuShortcut>⌘X</ContextMenuShortcut>
                    </ContextMenuItem>
                    <ContextMenuItem>
                        Copy
                        <ContextMenuShortcut>⌘C</ContextMenuShortcut>
                    </ContextMenuItem>
                    <ContextMenuItem>
                        Paste
                        <ContextMenuShortcut>⌘V</ContextMenuShortcut>
                    </ContextMenuItem>
                </ContextMenuGroup>
                <ContextMenuSeparator />
                <ContextMenuGroup>
                    <ContextMenuItem>Edit</ContextMenuItem>
                    <ContextMenuItem>Duplicate</ContextMenuItem>
                    <ContextMenuItem variant="destructive">Delete</ContextMenuItem>
                </ContextMenuGroup>
                <ContextMenuSeparator />
                <ContextMenuSub>
                    <ContextMenuSubTrigger>View details</ContextMenuSubTrigger>
                    <ContextMenuSubContent>
                        <ContextMenuItem>Share</ContextMenuItem>
                        <ContextMenuItem>Save as</ContextMenuItem>
                        <ContextMenuItem>Archive</ContextMenuItem>
                    </ContextMenuSubContent>
                </ContextMenuSub>
            </ContextMenuContent>
        </ContextMenu>
    );
}

export default ContextMenuDemoPreview;
