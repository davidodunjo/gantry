import { createFileRoute } from "@tanstack/react-router";
import {
    Calculator,
    Calendar,
    CreditCard01,
    FaceSmile,
    Settings01,
    User01,
} from "@untitledui/icons";
import { useState } from "react";
import ComponentPlayground from "@/components/component-playground/ComponentPlayground";
import PlaygroundControl from "@/components/component-playground/PlaygroundControl";
import ComponentPage from "@/components/ComponentPage";
import { Button } from "@/components/ui/button";
import {
    Command,
    CommandDialog,
    CommandEmpty,
    CommandGroup,
    CommandInput,
    CommandItem,
    CommandList,
    CommandSeparator,
    CommandShortcut,
} from "@/components/ui/command";

const modeOptions = ["inline", "dialog"] as const;
const shortcutOptions = ["show", "hide"] as const;

const suggestions = [
    { name: "Calendar", icon: Calendar, iconName: "Calendar" },
    { name: "Search emoji", icon: FaceSmile, iconName: "FaceSmile" },
    { name: "Calculator", icon: Calculator, iconName: "Calculator" },
] as const;

const settings = [
    { name: "Profile", icon: User01, iconName: "User01", shortcut: "⌘P" },
    { name: "Billing", icon: CreditCard01, iconName: "CreditCard01", shortcut: "⌘B" },
    { name: "Settings", icon: Settings01, iconName: "Settings01", shortcut: "⌘S" },
] as const;

const dialogHandlerCode = "const [open, setOpen] = useState(false);\n\n";

export const Route = createFileRoute("/_docs/components/command")({ component: CommandPage });

function CommandPage() {
    const [mode, setMode] = useState<(typeof modeOptions)[number]>("inline");
    const [shortcuts, setShortcuts] = useState<(typeof shortcutOptions)[number]>("show");
    const [isOpen, setIsOpen] = useState(false);
    const isDialog = mode === "dialog";
    const hasShortcuts = shortcuts === "show";
    const suggestionsCode = suggestions
        .map(({ name, iconName }) => `<CommandItem><${iconName} />${name}</CommandItem>`)
        .join("");
    const settingsCode = settings
        .map(
            ({ name, iconName, shortcut }) =>
                `<CommandItem><${iconName} />${name}${hasShortcuts ? `<CommandShortcut>${shortcut}</CommandShortcut>` : ""}</CommandItem>`,
        )
        .join("");
    const commandCode = `<Command${isDialog ? "" : ' className="w-80 max-w-full"'}><CommandInput placeholder="Type a command or search…" /><CommandList><CommandEmpty>No results found.</CommandEmpty><CommandGroup heading="Suggestions">${suggestionsCode}</CommandGroup><CommandSeparator /><CommandGroup heading="Settings">${settingsCode}</CommandGroup></CommandList></Command>`;
    const code = isDialog
        ? `${dialogHandlerCode}<Button variant="outline" onClick={() => setOpen(true)}>Open command menu</Button><CommandDialog open={open} onOpenChange={setOpen}>${commandCode}</CommandDialog>`
        : commandCode;
    const command = (
        <Command className={isDialog ? undefined : "w-80 max-w-full"}>
            <CommandInput placeholder="Type a command or search…" />
            <CommandList>
                <CommandEmpty>No results found.</CommandEmpty>
                <CommandGroup heading="Suggestions">
                    {suggestions.map(({ name, icon: Icon }) => (
                        <CommandItem key={name}>
                            <Icon />
                            {name}
                        </CommandItem>
                    ))}
                </CommandGroup>
                <CommandSeparator />
                <CommandGroup heading="Settings">
                    {settings.map(({ name, icon: Icon, shortcut }) => (
                        <CommandItem key={name}>
                            <Icon />
                            {name}
                            {hasShortcuts && <CommandShortcut>{shortcut}</CommandShortcut>}
                        </CommandItem>
                    ))}
                </CommandGroup>
            </CommandList>
        </Command>
    );

    return (
        <ComponentPage name="Command" description="Searches and runs commands from one list.">
            <ComponentPlayground
                code={code}
                tall={!isDialog}
                controls={
                    <>
                        <PlaygroundControl
                            label="Mode"
                            options={modeOptions}
                            value={mode}
                            onChange={setMode}
                        />
                        <PlaygroundControl
                            label="Shortcuts"
                            options={shortcutOptions}
                            value={shortcuts}
                            onChange={setShortcuts}
                        />
                    </>
                }
            >
                {isDialog ? (
                    <>
                        <Button variant="outline" onClick={() => setIsOpen(true)}>
                            Open command menu
                        </Button>
                        <CommandDialog open={isOpen} onOpenChange={setIsOpen}>
                            {command}
                        </CommandDialog>
                    </>
                ) : (
                    command
                )}
            </ComponentPlayground>
        </ComponentPage>
    );
}
