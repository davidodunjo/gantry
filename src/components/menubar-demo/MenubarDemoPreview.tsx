import * as BaseMenubar from "@registry/bases/base/ui/menubar";
import * as UiSdkMenubar from "@registry/bases/ui-sdk/ui/menubar";
import type { ComponentBase } from "@/configs/componentBases";

type MenubarDemoPreviewProps = { base: ComponentBase };

// An editor's menus: actions with shortcuts, a submenu, a toggle and a choice.
function MenubarDemoPreview({ base }: MenubarDemoPreviewProps) {
    const {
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
    } = base === "base" ? BaseMenubar : UiSdkMenubar;

    return (
        <Menubar>
            <MenubarMenu>
                <MenubarTrigger>File</MenubarTrigger>
                <MenubarContent>
                    <MenubarGroup>
                        <MenubarItem>
                            New document
                            <MenubarShortcut>⌘N</MenubarShortcut>
                        </MenubarItem>
                        <MenubarItem>
                            Open…
                            <MenubarShortcut>⌘O</MenubarShortcut>
                        </MenubarItem>
                        <MenubarSub>
                            <MenubarSubTrigger>Open recent</MenubarSubTrigger>
                            <MenubarSubContent>
                                <MenubarItem>Q3 roadmap</MenubarItem>
                                <MenubarItem>Launch checklist</MenubarItem>
                                <MenubarItem>Offsite notes</MenubarItem>
                            </MenubarSubContent>
                        </MenubarSub>
                    </MenubarGroup>
                    <MenubarSeparator />
                    <MenubarItem>
                        Print…
                        <MenubarShortcut>⌘P</MenubarShortcut>
                    </MenubarItem>
                </MenubarContent>
            </MenubarMenu>
            <MenubarMenu>
                <MenubarTrigger>Edit</MenubarTrigger>
                <MenubarContent>
                    <MenubarItem>
                        Undo
                        <MenubarShortcut>⌘Z</MenubarShortcut>
                    </MenubarItem>
                    <MenubarItem>
                        Redo
                        <MenubarShortcut>⇧⌘Z</MenubarShortcut>
                    </MenubarItem>
                    <MenubarSeparator />
                    <MenubarItem>Cut</MenubarItem>
                    <MenubarItem>Copy</MenubarItem>
                    <MenubarItem disabled>Paste</MenubarItem>
                </MenubarContent>
            </MenubarMenu>
            <MenubarMenu>
                <MenubarTrigger>View</MenubarTrigger>
                <MenubarContent>
                    <MenubarCheckboxItem defaultChecked>Show ruler</MenubarCheckboxItem>
                    <MenubarCheckboxItem>Show grid</MenubarCheckboxItem>
                    <MenubarSeparator />
                    <MenubarRadioGroup defaultValue="fit">
                        <MenubarRadioItem value="fit">Fit to window</MenubarRadioItem>
                        <MenubarRadioItem value="actual">Actual size</MenubarRadioItem>
                    </MenubarRadioGroup>
                </MenubarContent>
            </MenubarMenu>
        </Menubar>
    );
}

export default MenubarDemoPreview;
