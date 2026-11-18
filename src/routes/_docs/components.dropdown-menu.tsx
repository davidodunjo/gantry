import { createFileRoute } from "@tanstack/react-router";
import {
    ChevronDown,
    Copy01,
    DotsVertical,
    Edit01,
    LayersTwo01,
    LogOut01,
    Scissors01,
    Settings01,
    Trash01,
    User01,
} from "@untitledui/icons";
import { useState } from "react";
import DropdownMenuExamples from "@/components/component-examples/DropdownMenuExamples";
import ComponentPlayground from "@/components/component-playground/ComponentPlayground";
import PlaygroundControl from "@/components/component-playground/PlaygroundControl";
import ComponentPage from "@/components/ComponentPage";
import { Button } from "@/components/ui/button";
import {
    DropdownMenu,
    DropdownMenuCheckboxItem,
    DropdownMenuContent,
    DropdownMenuGroup,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuSeparator,
    DropdownMenuShortcut,
    DropdownMenuSub,
    DropdownMenuSubContent,
    DropdownMenuSubTrigger,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

const contentOptions = ["simple", "icons", "checkboxes"] as const;
const triggerOptions = ["button", "icon"] as const;

const simpleCode =
    '<DropdownMenuGroup><DropdownMenuItem>Cut<DropdownMenuShortcut>⌘X</DropdownMenuShortcut></DropdownMenuItem><DropdownMenuItem>Copy<DropdownMenuShortcut>⌘C</DropdownMenuShortcut></DropdownMenuItem><DropdownMenuItem>Paste<DropdownMenuShortcut>⌘V</DropdownMenuShortcut></DropdownMenuItem></DropdownMenuGroup><DropdownMenuSeparator /><DropdownMenuGroup><DropdownMenuItem>Edit</DropdownMenuItem><DropdownMenuItem>Duplicate</DropdownMenuItem><DropdownMenuItem variant="destructive">Delete</DropdownMenuItem></DropdownMenuGroup><DropdownMenuSeparator /><DropdownMenuSub><DropdownMenuSubTrigger>View details</DropdownMenuSubTrigger><DropdownMenuSubContent><DropdownMenuItem>Share</DropdownMenuItem><DropdownMenuItem>Save as</DropdownMenuItem><DropdownMenuItem>Archive</DropdownMenuItem></DropdownMenuSubContent></DropdownMenuSub>';

const iconsCode =
    '<DropdownMenuGroup><DropdownMenuItem><User01 />View profile<DropdownMenuShortcut>⌘K</DropdownMenuShortcut></DropdownMenuItem><DropdownMenuItem><Settings01 />Settings<DropdownMenuShortcut>⌘S</DropdownMenuShortcut></DropdownMenuItem><DropdownMenuItem><LayersTwo01 />Changelog</DropdownMenuItem></DropdownMenuGroup><DropdownMenuSeparator /><DropdownMenuGroup><DropdownMenuItem><Edit01 />Rename</DropdownMenuItem><DropdownMenuItem><Copy01 />Duplicate</DropdownMenuItem><DropdownMenuItem><Scissors01 />Move</DropdownMenuItem></DropdownMenuGroup><DropdownMenuSeparator /><DropdownMenuItem variant="destructive"><Trash01 />Delete</DropdownMenuItem><DropdownMenuItem><LogOut01 />Log out<DropdownMenuShortcut>⌥⇧Q</DropdownMenuShortcut></DropdownMenuItem>';

const checkboxesCode =
    "<DropdownMenuGroup><DropdownMenuLabel inset>View</DropdownMenuLabel><DropdownMenuCheckboxItem defaultChecked>Show bookmarks</DropdownMenuCheckboxItem><DropdownMenuCheckboxItem>Show full URLs</DropdownMenuCheckboxItem><DropdownMenuCheckboxItem defaultChecked>Show sidebar</DropdownMenuCheckboxItem></DropdownMenuGroup>";

const triggerCode = {
    button: '<DropdownMenuTrigger render={<Button variant="outline" />}>Account<ChevronDown data-icon="inline-end" /></DropdownMenuTrigger>',
    icon: '<DropdownMenuTrigger render={<Button variant="ghost" size="icon" aria-label="Open menu" />}><DotsVertical /></DropdownMenuTrigger>',
};

const chevronClassName =
    "transition-transform duration-quick ease-standard group-aria-expanded/button:rotate-180";

export const Route = createFileRoute("/_docs/components/dropdown-menu")({
    component: DropdownMenuPage,
});

function DropdownMenuPage() {
    const [content, setContent] = useState<(typeof contentOptions)[number]>("simple");
    const [trigger, setTrigger] = useState<(typeof triggerOptions)[number]>("button");
    const contentCode = { simple: simpleCode, icons: iconsCode, checkboxes: checkboxesCode }[
        content
    ];
    const chevronCode = `<ChevronDown data-icon="inline-end" className="${chevronClassName}" />`;
    const triggerMarkup =
        trigger === "button"
            ? triggerCode.button.replace('<ChevronDown data-icon="inline-end" />', chevronCode)
            : triggerCode.icon;

    return (
        <ComponentPage
            examples={<DropdownMenuExamples />}
            name="Dropdown Menu"
            description="Shows a list of actions from a trigger."
        >
            <ComponentPlayground
                code={`<DropdownMenu>${triggerMarkup}<DropdownMenuContent>${contentCode}</DropdownMenuContent></DropdownMenu>`}
                controls={
                    <>
                        <PlaygroundControl
                            label="Content"
                            options={contentOptions}
                            value={content}
                            onChange={setContent}
                        />
                        <PlaygroundControl
                            label="Trigger"
                            options={triggerOptions}
                            value={trigger}
                            onChange={setTrigger}
                        />
                    </>
                }
            >
                <DropdownMenu>
                    {trigger === "button" ? (
                        <DropdownMenuTrigger render={<Button variant="outline" />}>
                            Account
                            <ChevronDown data-icon="inline-end" className={chevronClassName} />
                        </DropdownMenuTrigger>
                    ) : (
                        <DropdownMenuTrigger
                            render={<Button variant="ghost" size="icon" aria-label="Open menu" />}
                        >
                            <DotsVertical />
                        </DropdownMenuTrigger>
                    )}
                    <DropdownMenuContent>
                        {content === "simple" && <SimpleContent />}
                        {content === "icons" && <IconsContent />}
                        {content === "checkboxes" && <CheckboxesContent />}
                    </DropdownMenuContent>
                </DropdownMenu>
            </ComponentPlayground>
        </ComponentPage>
    );
}

function SimpleContent() {
    return (
        <>
            <DropdownMenuGroup>
                <DropdownMenuItem>
                    Cut<DropdownMenuShortcut>⌘X</DropdownMenuShortcut>
                </DropdownMenuItem>
                <DropdownMenuItem>
                    Copy<DropdownMenuShortcut>⌘C</DropdownMenuShortcut>
                </DropdownMenuItem>
                <DropdownMenuItem>
                    Paste<DropdownMenuShortcut>⌘V</DropdownMenuShortcut>
                </DropdownMenuItem>
            </DropdownMenuGroup>
            <DropdownMenuSeparator />
            <DropdownMenuGroup>
                <DropdownMenuItem>Edit</DropdownMenuItem>
                <DropdownMenuItem>Duplicate</DropdownMenuItem>
                <DropdownMenuItem variant="destructive">Delete</DropdownMenuItem>
            </DropdownMenuGroup>
            <DropdownMenuSeparator />
            <DropdownMenuSub>
                <DropdownMenuSubTrigger>View details</DropdownMenuSubTrigger>
                <DropdownMenuSubContent>
                    <DropdownMenuItem>Share</DropdownMenuItem>
                    <DropdownMenuItem>Save as</DropdownMenuItem>
                    <DropdownMenuItem>Archive</DropdownMenuItem>
                </DropdownMenuSubContent>
            </DropdownMenuSub>
        </>
    );
}

function IconsContent() {
    return (
        <>
            <DropdownMenuGroup>
                <DropdownMenuItem>
                    <User01 />
                    View profile<DropdownMenuShortcut>⌘K</DropdownMenuShortcut>
                </DropdownMenuItem>
                <DropdownMenuItem>
                    <Settings01 />
                    Settings<DropdownMenuShortcut>⌘S</DropdownMenuShortcut>
                </DropdownMenuItem>
                <DropdownMenuItem>
                    <LayersTwo01 />
                    Changelog
                </DropdownMenuItem>
            </DropdownMenuGroup>
            <DropdownMenuSeparator />
            <DropdownMenuGroup>
                <DropdownMenuItem>
                    <Edit01 />
                    Rename
                </DropdownMenuItem>
                <DropdownMenuItem>
                    <Copy01 />
                    Duplicate
                </DropdownMenuItem>
                <DropdownMenuItem>
                    <Scissors01 />
                    Move
                </DropdownMenuItem>
            </DropdownMenuGroup>
            <DropdownMenuSeparator />
            <DropdownMenuItem variant="destructive">
                <Trash01 />
                Delete
            </DropdownMenuItem>
            <DropdownMenuItem>
                <LogOut01 />
                Log out<DropdownMenuShortcut>⌥⇧Q</DropdownMenuShortcut>
            </DropdownMenuItem>
        </>
    );
}

function CheckboxesContent() {
    return (
        <DropdownMenuGroup>
            <DropdownMenuLabel inset>View</DropdownMenuLabel>
            <DropdownMenuCheckboxItem defaultChecked>Show bookmarks</DropdownMenuCheckboxItem>
            <DropdownMenuCheckboxItem>Show full URLs</DropdownMenuCheckboxItem>
            <DropdownMenuCheckboxItem defaultChecked>Show sidebar</DropdownMenuCheckboxItem>
        </DropdownMenuGroup>
    );
}
