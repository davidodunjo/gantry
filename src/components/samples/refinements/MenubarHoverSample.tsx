import {
    Menubar,
    MenubarContent,
    MenubarItem,
    MenubarMenu,
    MenubarSeparator,
    MenubarShortcut,
    MenubarTrigger,
} from "@registry/bases/ui-sdk/ui/menubar";
import { Fragment, useState } from "react";
import SampleSection from "@/components/samples/duet/SampleSection";
import SampleStage from "@/components/samples/refinements/SampleStage";
import SampleSwitch from "@/components/samples/refinements/SampleSwitch";

const menus = [
    {
        name: "File",
        items: [
            ["New file", "⌘N"],
            ["Open…", "⌘O"],
            ["Save", "⌘S"],
        ],
    },
    {
        name: "Edit",
        items: [
            ["Undo", "⌘Z"],
            ["Redo", "⇧⌘Z"],
            ["Find", "⌘F"],
        ],
    },
    {
        name: "View",
        items: [
            ["Zoom in", "⌘+"],
            ["Zoom out", "⌘−"],
            ["Full screen", "⌃⌘F"],
        ],
    },
    {
        name: "Help",
        items: [
            ["Docs", ""],
            ["Shortcuts", "⌘/"],
        ],
    },
] as const;

// The real UI SDK Menubar with its menus controlled: while one is open, entering another trigger
// opens that one instead, as desktop menu bars do. UI SDK alone waits for a click.
function MenubarHoverSample() {
    const [isHoverSwitching, setIsHoverSwitching] = useState(true);
    const [openMenu, setOpenMenu] = useState<string | null>(null);
    const [status, setStatus] = useState("");

    return (
        <SampleSection
            title="7. Menubar: glide between menus"
            bet="Once one menu is open, moving along the bar switches menus without another click."
        >
            <SampleStage
                controls={
                    <SampleSwitch
                        label="Switch on hover"
                        checked={isHoverSwitching}
                        onCheckedChange={setIsHoverSwitching}
                    />
                }
                status={status || "Open File, then move the pointer to Edit and View."}
            >
                <Menubar>
                    {menus.map((menu) => (
                        <MenubarMenu
                            key={menu.name}
                            open={openMenu === menu.name}
                            onOpenChange={(isOpen) =>
                                setOpenMenu((current) =>
                                    isOpen ? menu.name : current === menu.name ? null : current,
                                )
                            }
                        >
                            <MenubarTrigger
                                onPointerEnter={() => {
                                    if (isHoverSwitching && openMenu && openMenu !== menu.name) {
                                        setOpenMenu(menu.name);
                                    }
                                }}
                            >
                                {menu.name}
                            </MenubarTrigger>
                            <MenubarContent>
                                {menu.items.map(([label, shortcut], index) => (
                                    <Fragment key={label}>
                                        {index === 2 && <MenubarSeparator />}
                                        <MenubarItem
                                            onClick={() => setStatus(`${menu.name} → ${label}`)}
                                        >
                                            {label}
                                            {shortcut && (
                                                <MenubarShortcut>{shortcut}</MenubarShortcut>
                                            )}
                                        </MenubarItem>
                                    </Fragment>
                                ))}
                            </MenubarContent>
                        </MenubarMenu>
                    ))}
                </Menubar>
            </SampleStage>
        </SampleSection>
    );
}

export default MenubarHoverSample;
