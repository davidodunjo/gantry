import { Button as BaseButton } from "@registry/bases/base/ui/button";
import * as BaseCommand from "@registry/bases/base/ui/command";
import { Button as UiSdkButton } from "@registry/bases/ui-sdk/ui/button";
import * as UiSdkCommand from "@registry/bases/ui-sdk/ui/command";
import { File06, Grid01 } from "@untitledui/icons";
import { useState } from "react";
import type { ComponentBase } from "@/configs/componentBases";

type CommandDemoPreviewProps = { base: ComponentBase };

const groups = [
    {
        tab: "components",
        heading: "Components",
        Icon: Grid01,
        results: [
            { name: "Select", hint: "Picks one value from a list" },
            { name: "Combobox", hint: "Select with typing to filter" },
            { name: "Command", hint: "Search and run actions" },
        ],
    },
    {
        tab: "docs",
        heading: "Docs",
        Icon: File06,
        results: [
            { name: "Theming", hint: "Colours, radius and fonts" },
            { name: "Installation", hint: "Add Gantry to an app" },
        ],
    },
];

// Gantry's search palette, inline and in a dialog.
function CommandDemoPreview({ base }: CommandDemoPreviewProps) {
    const parts = base === "base" ? BaseCommand : UiSdkCommand;
    const { CommandDialog } = parts;
    const Button = base === "base" ? BaseButton : UiSdkButton;
    const [isOpen, setIsOpen] = useState(false);

    return (
        <div className="flex w-md max-w-full flex-col items-center gap-6">
            <SearchPalette parts={parts} />
            <Button variant="outline" onClick={() => setIsOpen(true)}>
                Open search
            </Button>
            <CommandDialog open={isOpen} onOpenChange={setIsOpen}>
                <SearchPalette parts={parts} onSelect={() => setIsOpen(false)} />
            </CommandDialog>
        </div>
    );
}

type SearchPaletteProps = {
    parts: typeof BaseCommand | typeof UiSdkCommand;
    onSelect?: (value: string) => void;
};

function SearchPalette({ parts, onSelect }: SearchPaletteProps) {
    const {
        Command,
        CommandEmpty,
        CommandFooter,
        CommandGroup,
        CommandHint,
        CommandInput,
        CommandItem,
        CommandKeyHint,
        CommandList,
        CommandTab,
        CommandTabs,
    } = parts;
    const [tab, setTab] = useState("all");

    return (
        <Command className="h-auto">
            <CommandInput placeholder="Search components and docs…" aria-label="Search" />
            <CommandTabs value={tab} onValueChange={setTab}>
                <CommandTab value="all">All</CommandTab>
                <CommandTab value="components">Components</CommandTab>
                <CommandTab value="docs">Docs</CommandTab>
            </CommandTabs>
            <CommandList>
                <CommandEmpty>No results found.</CommandEmpty>
                {groups
                    .filter((group) => tab === "all" || group.tab === tab)
                    .map(({ heading, Icon, results }) => (
                        <CommandGroup key={heading} heading={heading}>
                            {results.map(({ name, hint }) => (
                                <CommandItem
                                    key={name}
                                    value={name}
                                    keywords={[hint]}
                                    onSelect={onSelect}
                                >
                                    <Icon />
                                    {name}
                                    <CommandHint>{hint}</CommandHint>
                                </CommandItem>
                            ))}
                        </CommandGroup>
                    ))}
            </CommandList>
            <CommandFooter>
                <CommandKeyHint keys={["↑", "↓"]}>Move</CommandKeyHint>
                <CommandKeyHint keys={["↵"]}>Open</CommandKeyHint>
                <CommandKeyHint keys={["←", "→"]}>Tabs</CommandKeyHint>
            </CommandFooter>
        </Command>
    );
}

export default CommandDemoPreview;
