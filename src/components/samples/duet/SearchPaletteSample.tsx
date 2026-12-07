import { File06, Grid01, SearchLg, XClose } from "@untitledui/icons";
import SampleKeys from "@/components/samples/duet/SampleKeys";
import SampleSection from "@/components/samples/duet/SampleSection";
import { cn } from "@/lib/utils";

const tabs = ["All", "Components", "Docs"] as const;

const groups = [
    {
        title: "Components",
        results: [
            { id: "select", name: "Select", hint: "Picks one value from a list", Icon: Grid01 },
            {
                id: "combobox",
                name: "Combobox",
                hint: "Select with typing to filter",
                Icon: Grid01,
            },
        ],
    },
    {
        title: "Docs",
        results: [
            { id: "theming", name: "Theming", hint: "Colours, radius and fonts", Icon: File06 },
        ],
    },
] as const;

// Gantry's Command as an app-wide search palette, drawn open.
function SearchPaletteSample() {
    return (
        <SampleSection
            title="4 · Search palette"
            bet="A borderless search, tabs switched with ← and →, grouped results with a quiet hint, and a footer of key hints. Gantry's Command."
        >
            <div className="flex w-full max-w-md flex-col rounded-xl bg-popover shadow-xl ring-1 ring-border">
                <div className="flex h-11 items-center gap-2 border-b px-3">
                    <SearchLg className="size-4 text-icon" />
                    <span className="flex-1 text-sm text-foreground">sel</span>
                    <XClose className="size-4 text-icon" />
                </div>

                <div className="flex gap-1 px-2 pt-2">
                    {tabs.map((tab) => (
                        <span
                            key={tab}
                            className={cn(
                                "rounded-md px-2 py-1 text-xs font-medium text-muted-foreground",
                                tab === "All" && "bg-accent text-foreground",
                            )}
                        >
                            {tab}
                        </span>
                    ))}
                </div>

                <div className="flex flex-col gap-2 p-1 pt-2">
                    {groups.map((group) => (
                        <div key={group.title} className="flex flex-col gap-px">
                            <p className="px-1.5 py-1 text-xs font-medium text-muted-foreground">
                                {group.title}
                            </p>
                            {group.results.map(({ id, name, hint, Icon }) => (
                                <div
                                    key={id}
                                    className={cn(
                                        "flex h-8 items-center gap-2 rounded-md px-1.5 text-sm",
                                        id === "select" && "bg-accent",
                                    )}
                                >
                                    <Icon className="size-4 text-icon" />
                                    <span className="font-medium text-foreground">{name}</span>
                                    <span className="truncate text-muted-foreground">{hint}</span>
                                </div>
                            ))}
                        </div>
                    ))}
                </div>

                <div className="flex items-center gap-3 border-t px-3 py-2 text-xs text-muted-foreground">
                    <span className="flex items-center gap-1">
                        <SampleKeys keys={["↑", "↓"]} /> Move
                    </span>
                    <span className="flex items-center gap-1">
                        <SampleKeys keys={["↵"]} /> Open
                    </span>
                    <span className="flex items-center gap-1">
                        <SampleKeys keys={["←", "→"]} /> Tabs
                    </span>
                </div>
            </div>
        </SampleSection>
    );
}

export default SearchPaletteSample;
