import { createFileRoute } from "@tanstack/react-router";
import { type ReactNode, useState } from "react";
import ComponentPlayground from "@/components/component-playground/ComponentPlayground";
import PlaygroundControl from "@/components/component-playground/PlaygroundControl";
import ComponentPage from "@/components/ComponentPage";
import {
    Menubar,
    MenubarCheckboxItem,
    MenubarContent,
    MenubarGroup,
    MenubarItem,
    MenubarMenu,
    MenubarRadioGroup,
    MenubarRadioItem,
    MenubarSeparator,
    MenubarShortcut,
    MenubarSub,
    MenubarSubContent,
    MenubarSubTrigger,
    MenubarTrigger,
} from "@/components/ui/menubar";

const viewOptions = ["actions", "checkboxes", "radios"] as const;

const viewExamples: Record<(typeof viewOptions)[number], { code: string; preview: ReactNode }> = {
    actions: {
        code: "<MenubarItem>Zoom in</MenubarItem><MenubarItem>Zoom out</MenubarItem>",
        preview: (
            <>
                <MenubarItem>Zoom in</MenubarItem>
                <MenubarItem>Zoom out</MenubarItem>
            </>
        ),
    },
    checkboxes: {
        code: "<MenubarGroup><MenubarCheckboxItem defaultChecked>Show toolbar</MenubarCheckboxItem><MenubarCheckboxItem>Show status bar</MenubarCheckboxItem></MenubarGroup>",
        preview: (
            <MenubarGroup>
                <MenubarCheckboxItem defaultChecked>Show toolbar</MenubarCheckboxItem>
                <MenubarCheckboxItem>Show status bar</MenubarCheckboxItem>
            </MenubarGroup>
        ),
    },
    radios: {
        code: '<MenubarRadioGroup defaultValue="comfortable"><MenubarRadioItem value="compact">Compact</MenubarRadioItem><MenubarRadioItem value="comfortable">Comfortable</MenubarRadioItem></MenubarRadioGroup>',
        preview: (
            <MenubarRadioGroup defaultValue="comfortable">
                <MenubarRadioItem value="compact">Compact</MenubarRadioItem>
                <MenubarRadioItem value="comfortable">Comfortable</MenubarRadioItem>
            </MenubarRadioGroup>
        ),
    },
};

export const Route = createFileRoute("/_docs/components/menubar")({ component: MenubarPage });

function MenubarPage() {
    const [view, setView] = useState<(typeof viewOptions)[number]>("actions");
    const viewExample = viewExamples[view];

    return (
        <ComponentPage name="Menubar" description="Groups menus along a persistent bar.">
            <ComponentPlayground
                code={`<Menubar><MenubarMenu><MenubarTrigger>File</MenubarTrigger><MenubarContent><MenubarItem>New tab<MenubarShortcut>⌘T</MenubarShortcut></MenubarItem><MenubarSeparator /><MenubarSub><MenubarSubTrigger>Share</MenubarSubTrigger><MenubarSubContent><MenubarItem>Email link</MenubarItem><MenubarItem>Messages</MenubarItem></MenubarSubContent></MenubarSub></MenubarContent></MenubarMenu><MenubarMenu><MenubarTrigger>Edit</MenubarTrigger><MenubarContent><MenubarItem>Undo<MenubarShortcut>⌘Z</MenubarShortcut></MenubarItem><MenubarItem>Redo</MenubarItem></MenubarContent></MenubarMenu><MenubarMenu><MenubarTrigger>View</MenubarTrigger><MenubarContent>${viewExample.code}</MenubarContent></MenubarMenu></Menubar>`}
                controls={
                    <PlaygroundControl
                        label="View menu"
                        options={viewOptions}
                        value={view}
                        onChange={setView}
                    />
                }
            >
                <Menubar>
                    <MenubarMenu>
                        <MenubarTrigger>File</MenubarTrigger>
                        <MenubarContent>
                            <MenubarItem>
                                New tab<MenubarShortcut>⌘T</MenubarShortcut>
                            </MenubarItem>
                            <MenubarSeparator />
                            <MenubarSub>
                                <MenubarSubTrigger>Share</MenubarSubTrigger>
                                <MenubarSubContent>
                                    <MenubarItem>Email link</MenubarItem>
                                    <MenubarItem>Messages</MenubarItem>
                                </MenubarSubContent>
                            </MenubarSub>
                        </MenubarContent>
                    </MenubarMenu>
                    <MenubarMenu>
                        <MenubarTrigger>Edit</MenubarTrigger>
                        <MenubarContent>
                            <MenubarItem>
                                Undo<MenubarShortcut>⌘Z</MenubarShortcut>
                            </MenubarItem>
                            <MenubarItem>Redo</MenubarItem>
                        </MenubarContent>
                    </MenubarMenu>
                    <MenubarMenu>
                        <MenubarTrigger>View</MenubarTrigger>
                        <MenubarContent>{viewExample.preview}</MenubarContent>
                    </MenubarMenu>
                </Menubar>
            </ComponentPlayground>
        </ComponentPage>
    );
}
