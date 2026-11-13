import { Combobox as ComboboxPrimitive } from "@base-ui/react/combobox";
import { linkOptions, useNavigate } from "@tanstack/react-router";
import { ArrowRight, CornerDownLeft, SearchLg } from "@untitledui/icons";
import { cn } from "cn";
import { useEffect, useState } from "react";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import { Kbd, KbdGroup } from "@/components/ui/kbd";
import { listItemClassName, listLabelClassName } from "@/components/ui/list-item";
import { componentLinks } from "@/configs/navigationConfig";

const searchGroups = [
    {
        value: "Pages",
        items: [
            { name: "Installation", link: linkOptions({ to: "/installation" }) },
            { name: "Principles", link: linkOptions({ to: "/principles" }) },
            { name: "Design tokens", link: linkOptions({ to: "/design-tokens" }) },
        ],
    },
    { value: "Components", items: componentLinks },
];

const modifierKeyLabel = /Mac|iPhone|iPad/.test(navigator.userAgent) ? "⌘" : "Ctrl";

type SearchEntry = (typeof searchGroups)[number]["items"][number];

function DocsSearch() {
    const [isOpen, setIsOpen] = useState(false);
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
                <SearchLg className="size-3.5" />
                <span className="max-sm:sr-only">Search</span>
                <KbdGroup className="max-sm:hidden">
                    <Kbd>{modifierKeyLabel}</Kbd>
                    <Kbd>K</Kbd>
                </KbdGroup>
            </button>

            <Dialog open={isOpen} onOpenChange={setIsOpen}>
                <DialogContent
                    showCloseButton={false}
                    className="top-[12vh] max-w-lg translate-y-0 gap-0 overflow-hidden rounded-xl p-0"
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
                        <div className="p-2 pb-0">
                            <label className="flex h-9 items-center gap-2 rounded-lg bg-background px-2.5 ring-1 ring-input ring-inset focus-within:ring-2 focus-within:ring-ring">
                                <SearchLg className="size-4 shrink-0 text-foreground/40" />
                                <ComboboxPrimitive.Input
                                    placeholder="Search documentation…"
                                    className="min-w-0 flex-1 bg-transparent text-sm text-foreground outline-none placeholder:text-muted-foreground"
                                />
                            </label>
                        </div>

                        <ComboboxPrimitive.Empty className="py-10 text-center text-sm text-muted-foreground empty:hidden">
                            No results.
                        </ComboboxPrimitive.Empty>

                        <ComboboxPrimitive.List className="no-scrollbar max-h-80 scroll-py-1 overflow-y-auto overscroll-contain p-1 empty:hidden">
                            {(searchGroup: (typeof searchGroups)[number]) => (
                                <ComboboxPrimitive.Group
                                    key={searchGroup.value}
                                    items={searchGroup.items}
                                    className="pb-1"
                                >
                                    <ComboboxPrimitive.GroupLabel
                                        className={cn(listLabelClassName, "pt-2")}
                                    >
                                        {searchGroup.value}
                                    </ComboboxPrimitive.GroupLabel>
                                    <ComboboxPrimitive.Collection>
                                        {(entry: SearchEntry) => (
                                            <ComboboxPrimitive.Item
                                                key={entry.name}
                                                value={entry}
                                                className={cn(
                                                    listItemClassName,
                                                    "text-foreground/80 data-highlighted:text-foreground",
                                                )}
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

                    <div className="flex items-center gap-2 border-t border-border px-3 py-2 text-xs text-muted-foreground">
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
