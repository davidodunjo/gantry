import { Combobox as ComboboxPrimitive } from "@base-ui/react/combobox";
import { Dialog, DialogContent, DialogTitle } from "@registry/bases/base/ui/dialog";
import { Kbd, KbdGroup } from "@registry/bases/base/ui/kbd";
import { menuItemClassName, menuLabelClassName } from "@registry/styles/menu";
import { linkOptions, useNavigate } from "@tanstack/react-router";
import { ArrowRight, CornerDownLeft, SearchLg } from "@untitledui/icons";
import { useEffect, useId, useState, useSyncExternalStore } from "react";
import { componentLinks } from "@/configs/navigationConfig";
import { cn } from "@/lib/utils";

const searchGroups = [
    {
        value: "Pages",
        items: [{ name: "Installation", link: linkOptions({ to: "/installation" }) }],
    },
    { value: "Components", items: componentLinks },
];

type SearchEntry = (typeof searchGroups)[number]["items"][number];

function subscribeToNothing() {
    return () => {};
}

// The search pill and its palette, from the old Gantry: Ctrl or ⌘ K opens it from anywhere.
function DocsSearch() {
    const [isOpen, setIsOpen] = useState(false);
    const inputId = useId();
    // The modifier depends on the platform, which only the browser knows; the server says Ctrl.
    const modifierKeyLabel = useSyncExternalStore(
        subscribeToNothing,
        () => (/Mac|iPhone|iPad/.test(navigator.userAgent) ? "⌘" : "Ctrl"),
        () => "Ctrl",
    );
    const navigate = useNavigate();

    useEffect(() => {
        function handleKeyDown(event: KeyboardEvent) {
            if (event.key.toLowerCase() !== "k" || !(event.metaKey || event.ctrlKey)) return;
            event.preventDefault();
            setIsOpen((wasOpen) => !wasOpen);
        }

        window.addEventListener("keydown", handleKeyDown);
        return () => window.removeEventListener("keydown", handleKeyDown);
    }, []);

    function handleSelect(entry: SearchEntry | null) {
        if (!entry) return;
        setIsOpen(false);
        navigate(entry.link);
    }

    return (
        <>
            <button
                type="button"
                onClick={() => setIsOpen(true)}
                className="flex h-8 cursor-pointer items-center gap-2 rounded-full bg-accent ps-2.5 pe-1 text-sm text-muted-foreground transition-colors duration-100 ease-linear hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring max-sm:pe-2.5"
            >
                <SearchLg aria-hidden="true" className="size-3.5" />
                <span className="max-sm:sr-only">Search</span>
                <KbdGroup className="max-sm:hidden">
                    <Kbd>{modifierKeyLabel}</Kbd>
                    <Kbd>K</Kbd>
                </KbdGroup>
            </button>

            <Dialog open={isOpen} onOpenChange={setIsOpen}>
                <DialogContent
                    showCloseButton={false}
                    className="top-[12vh] bottom-auto max-w-lg gap-0 overflow-hidden rounded-xl p-0 sm:top-[12vh] sm:max-w-lg sm:translate-y-0"
                >
                    <DialogTitle className="sr-only">Search documentation</DialogTitle>

                    <ComboboxPrimitive.Root
                        items={searchGroups}
                        inline
                        open
                        autoHighlight
                        itemToStringLabel={(entry: SearchEntry) => entry.name}
                        onValueChange={handleSelect}
                    >
                        <div className="flex h-10 items-center border-b">
                            <label
                                htmlFor={inputId}
                                className="flex h-full flex-1 cursor-text items-center gap-2 px-3"
                            >
                                <SearchLg
                                    aria-hidden="true"
                                    className="size-4 shrink-0 text-icon"
                                />
                                <ComboboxPrimitive.Input
                                    id={inputId}
                                    placeholder="Search documentation…"
                                    className="min-w-0 flex-1 bg-transparent text-sm text-foreground outline-none placeholder:text-muted-foreground"
                                />
                            </label>
                        </div>

                        <ComboboxPrimitive.Empty className="py-10 text-center text-sm text-muted-foreground empty:hidden">
                            No results.
                        </ComboboxPrimitive.Empty>

                        <ComboboxPrimitive.List className="scrollbar-hidden max-h-80 scroll-py-1 overflow-y-auto overscroll-contain p-1 empty:hidden">
                            {(searchGroup: (typeof searchGroups)[number]) => (
                                <ComboboxPrimitive.Group
                                    key={searchGroup.value}
                                    items={searchGroup.items}
                                    className="flex flex-col gap-px pb-1"
                                >
                                    <ComboboxPrimitive.GroupLabel className={menuLabelClassName}>
                                        {searchGroup.value}
                                    </ComboboxPrimitive.GroupLabel>
                                    <ComboboxPrimitive.Collection>
                                        {(entry: SearchEntry) => (
                                            <ComboboxPrimitive.Item
                                                key={entry.name}
                                                value={entry}
                                                className={cn(menuItemClassName)}
                                            >
                                                <ArrowRight />
                                                {entry.name}
                                            </ComboboxPrimitive.Item>
                                        )}
                                    </ComboboxPrimitive.Collection>
                                </ComboboxPrimitive.Group>
                            )}
                        </ComboboxPrimitive.List>
                    </ComboboxPrimitive.Root>

                    <div className="flex h-10 items-center gap-2 border-t px-3 text-xs text-muted-foreground">
                        <Kbd>
                            <CornerDownLeft />
                        </Kbd>
                        Go to page
                    </div>
                </DialogContent>
            </Dialog>
        </>
    );
}

export default DocsSearch;
