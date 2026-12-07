import {
    commandClassName,
    commandEmptyClassName,
    commandGroupClassName,
    commandGroupLabelClassName,
    commandInputClassName,
    commandInputWrapperClassName,
    commandItemClassName,
    commandListClassName,
    commandShortcutClassName,
} from "@registry/styles/command";
import {
    Bell01,
    Copy01,
    File06,
    Folder,
    Moon01,
    Plus,
    SearchSm,
    Settings01,
    Share07,
    Users01,
} from "@untitledui/icons";
import { type ComponentType, useEffect, useId, useState } from "react";
import SampleKeys from "@/components/samples/duet/SampleKeys";
import SampleSection from "@/components/samples/duet/SampleSection";
import SampleStage from "@/components/samples/refinements/SampleStage";
import SampleSwitch from "@/components/samples/refinements/SampleSwitch";
import scrollWithin from "@/components/samples/refinements/scrollWithin";
import { cn } from "@/lib/utils";

type CommandEntry = { label: string; Icon: ComponentType<{ className?: string }> };

const commands: CommandEntry[] = [
    { label: "New project", Icon: Plus },
    { label: "New file", Icon: File06 },
    { label: "Open settings", Icon: Settings01 },
    { label: "Open folder", Icon: Folder },
    { label: "Invite people", Icon: Users01 },
    { label: "Notifications", Icon: Bell01 },
    { label: "Share project", Icon: Share07 },
    { label: "Duplicate project", Icon: Copy01 },
    { label: "Toggle dark mode", Icon: Moon01 },
];

const maxRecents = 3;

// Words that start with the query rank above matches inside a word, so the top match is the one
// Tab can finish.
function rank(query: string) {
    const needle = query.trim().toLowerCase();
    if (!needle) return commands;
    const starts = commands.filter((command) => command.label.toLowerCase().startsWith(needle));
    const contains = commands.filter(
        (command) => !starts.includes(command) && command.label.toLowerCase().includes(needle),
    );
    return [...starts, ...contains];
}

function CommandRecentsSample() {
    const [showsRecents, setShowsRecents] = useState(true);
    const [completesOnTab, setCompletesOnTab] = useState(true);
    const [query, setQuery] = useState("");
    const [recents, setRecents] = useState(["Open settings", "Invite people"]);
    const [activeIndex, setActiveIndex] = useState(0);
    const [status, setStatus] = useState("");
    const listId = useId();

    const isEmpty = query.trim() === "";
    const recentEntries = recents
        .map((label) => commands.find((command) => command.label === label))
        .filter((command): command is CommandEntry => command !== undefined);
    const groups =
        isEmpty && showsRecents && recentEntries.length > 0
            ? [
                  { label: "Recent", entries: recentEntries },
                  {
                      label: "All commands",
                      entries: commands.filter((command) => !recents.includes(command.label)),
                  },
              ]
            : [{ label: isEmpty ? "All commands" : "Results", entries: rank(query) }];
    const flat = groups.flatMap((group) => group.entries);
    const active = flat[Math.min(activeIndex, flat.length - 1)];
    // The ghost completion: only when the active command starts with what was typed.
    const completion =
        completesOnTab && !isEmpty && active?.label.toLowerCase().startsWith(query.toLowerCase())
            ? active.label.slice(query.length)
            : "";

    const activeId = active ? `${listId}-${flat.indexOf(active)}` : undefined;

    useEffect(() => {
        const item = activeId ? document.getElementById(activeId) : null;
        if (item?.parentElement?.parentElement)
            scrollWithin(item.parentElement.parentElement, item);
    }, [activeId]);

    function updateQuery(value: string) {
        setQuery(value);
        setActiveIndex(0);
    }

    function run(command: CommandEntry) {
        setStatus(`Ran "${command.label}".`);
        setRecents((current) =>
            [command.label, ...current.filter((label) => label !== command.label)].slice(
                0,
                maxRecents,
            ),
        );
        updateQuery("");
    }

    function handleKeyDown(event: React.KeyboardEvent) {
        if (event.key === "ArrowDown" || event.key === "ArrowUp") {
            event.preventDefault();
            const delta = event.key === "ArrowDown" ? 1 : -1;
            setActiveIndex((index) => (index + delta + flat.length) % Math.max(flat.length, 1));
        } else if (event.key === "Enter" && active) {
            event.preventDefault();
            run(active);
        } else if (event.key === "Tab" && !event.shiftKey && completesOnTab && active && !isEmpty) {
            if (active.label === query) return;
            event.preventDefault();
            setQuery(active.label);
            setActiveIndex(flat.indexOf(active));
        } else if (event.key === "Escape" && query) {
            event.preventDefault();
            updateQuery("");
        }
    }

    return (
        <SampleSection
            title="6. Command: recents first, Tab to finish"
            bet="An empty search shows what you picked last, and Tab completes the top match into the field like a shell."
        >
            <SampleStage
                controls={
                    <>
                        <SampleSwitch
                            label="Recent picks first"
                            checked={showsRecents}
                            onCheckedChange={setShowsRecents}
                        />
                        <SampleSwitch
                            label="Tab completes"
                            checked={completesOnTab}
                            onCheckedChange={setCompletesOnTab}
                        />
                    </>
                }
                status={
                    status ||
                    "Type “op”, press Tab, then Enter. Recents update as you run commands."
                }
            >
                <div className={cn(commandClassName, "h-auto w-full max-w-sm")}>
                    <div className={commandInputWrapperClassName}>
                        <SearchSm />
                        <div className="relative flex h-full min-w-0 flex-1 items-center">
                            {completion && (
                                <span
                                    aria-hidden="true"
                                    className="pointer-events-none absolute inset-y-0 left-0 flex items-center text-sm whitespace-pre"
                                >
                                    <span className="invisible">{query}</span>
                                    <span className="text-icon-hover">{completion}</span>
                                </span>
                            )}
                            <input
                                role="combobox"
                                aria-expanded="true"
                                aria-controls={listId}
                                aria-autocomplete={completesOnTab ? "both" : "list"}
                                aria-activedescendant={activeId}
                                aria-label="Search commands"
                                placeholder="Search commands…"
                                value={query}
                                onChange={(event) => updateQuery(event.target.value)}
                                onKeyDown={handleKeyDown}
                                className={cn(commandInputClassName, "relative")}
                            />
                        </div>
                        {completion && <SampleKeys keys={["Tab"]} />}
                    </div>
                    <div
                        id={listId}
                        role="listbox"
                        aria-label="Commands"
                        className={commandListClassName}
                    >
                        {flat.length === 0 && <p className={commandEmptyClassName}>No results.</p>}
                        {groups.map(
                            (group) =>
                                group.entries.length > 0 && (
                                    <div
                                        key={group.label}
                                        role="group"
                                        aria-label={group.label}
                                        className={commandGroupClassName}
                                    >
                                        <div className={commandGroupLabelClassName}>
                                            {group.label}
                                        </div>
                                        {group.entries.map((command) => {
                                            const index = flat.indexOf(command);
                                            const isActive = command === active;
                                            return (
                                                <div
                                                    key={command.label}
                                                    id={`${listId}-${index}`}
                                                    role="option"
                                                    tabIndex={-1}
                                                    onKeyDown={handleKeyDown}
                                                    aria-selected={isActive}
                                                    data-highlighted={isActive || undefined}
                                                    onPointerMove={() => setActiveIndex(index)}
                                                    onMouseDown={(event) => event.preventDefault()}
                                                    onClick={() => run(command)}
                                                    className={commandItemClassName}
                                                >
                                                    <command.Icon />
                                                    {command.label}
                                                    {isActive && (
                                                        <span className={commandShortcutClassName}>
                                                            ↵
                                                        </span>
                                                    )}
                                                </div>
                                            );
                                        })}
                                    </div>
                                ),
                        )}
                    </div>
                </div>
            </SampleStage>
        </SampleSection>
    );
}

export default CommandRecentsSample;
