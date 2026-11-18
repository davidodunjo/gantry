import { Autocomplete as AutocompletePrimitive } from "@base-ui/react/autocomplete";
import { Check, SearchLg } from "@untitledui/icons";
import { cn } from "cn";
import {
    Children,
    type ComponentProps,
    createContext,
    isValidElement,
    type ReactNode,
    useContext,
    useMemo,
    useState,
} from "react";
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogHeader,
    DialogTitle,
} from "@/components/ui/dialog";
import { listItemClassName, listLabelClassName } from "@/components/ui/list-item";

type CommandFilter = (value: string, search: string, keywords?: string[]) => boolean;

type CommandContextProps = {
    search: string;
    isMatch: (value: string, keywords?: string[]) => boolean;
};

const CommandContext = createContext<CommandContextProps | null>(null);

function useCommand() {
    const context = useContext(CommandContext);

    if (!context) {
        throw new Error("Command parts must be used within a <Command />");
    }

    return context;
}

// Reads the text of an item's children, as cmdk does, when it has no `value`.
function getNodeText(node: ReactNode): string {
    if (typeof node === "string" || typeof node === "number") return String(node);
    if (!isValidElement<{ children?: ReactNode }>(node)) return "";
    return Children.toArray(node.props.children).map(getNodeText).join("");
}

function Command({
    className,
    children,
    shouldFilter = true,
    filter,
    ...props
}: ComponentProps<"div"> & {
    shouldFilter?: boolean;
    filter?: CommandFilter;
}) {
    const [search, setSearch] = useState("");
    const { contains } = AutocompletePrimitive.useFilter({ sensitivity: "base" });
    const context = useMemo<CommandContextProps>(
        () => ({
            search,
            isMatch: (value, keywords) => {
                if (!shouldFilter || !search) return true;
                if (filter) return filter(value, search, keywords);
                return contains([value, ...(keywords ?? [])].join(" "), search);
            },
        }),
        [search, shouldFilter, filter, contains],
    );

    function handleSearchChange(
        nextSearch: string,
        { reason }: AutocompletePrimitive.Root.ChangeEventDetails,
    ) {
        if (reason === "item-press" || reason === "list-navigation") return;
        setSearch(nextSearch);
    }

    return (
        <CommandContext.Provider value={context}>
            <div
                data-slot="command"
                className={cn(
                    "flex size-full flex-col overflow-hidden rounded-xl bg-popover text-popover-foreground shadow-lg ring-1 ring-border in-data-[slot=dialog-content]:rounded-none in-data-[slot=dialog-content]:shadow-none in-data-[slot=dialog-content]:ring-0",
                    className,
                )}
                {...props}
            >
                <AutocompletePrimitive.Root
                    inline
                    open
                    mode="none"
                    autoHighlight="always"
                    keepHighlight
                    value={search}
                    onValueChange={handleSearchChange}
                >
                    {children}
                </AutocompletePrimitive.Root>
            </div>
        </CommandContext.Provider>
    );
}

function CommandDialog({
    title = "Command Palette",
    description = "Search for a command to run...",
    children,
    className,
    showCloseButton = false,
    ...props
}: Omit<ComponentProps<typeof Dialog>, "children"> & {
    title?: string;
    description?: string;
    className?: string;
    showCloseButton?: boolean;
    children: ReactNode;
}) {
    return (
        <Dialog {...props}>
            <DialogContent
                data-slot="command-dialog"
                className={cn(
                    "top-[12vh] max-w-lg translate-y-0 gap-0 overflow-hidden rounded-xl p-0",
                    className,
                )}
                showCloseButton={showCloseButton}
            >
                <DialogHeader className="sr-only">
                    <DialogTitle>{title}</DialogTitle>
                    <DialogDescription>{description}</DialogDescription>
                </DialogHeader>
                {children}
            </DialogContent>
        </Dialog>
    );
}

function CommandInput({ className, ...props }: AutocompletePrimitive.Input.Props) {
    return (
        <div data-slot="command-input-wrapper" className="p-2 pb-0">
            <label className="flex h-9 items-center gap-2 rounded-lg bg-background px-2.5 ring-1 ring-input transition-shadow duration-feedback ease-feedback ring-inset focus-within:ring-2 focus-within:ring-ring">
                <SearchLg className="size-4 shrink-0 text-foreground/40" />
                <AutocompletePrimitive.Input
                    data-slot="command-input"
                    className={cn(
                        "min-w-0 flex-1 bg-transparent text-sm text-foreground outline-none placeholder:font-normal placeholder:text-muted-foreground disabled:cursor-not-allowed disabled:opacity-50",
                        className,
                    )}
                    {...props}
                />
            </label>
        </div>
    );
}

function CommandList({ className, ...props }: AutocompletePrimitive.List.Props) {
    return (
        <AutocompletePrimitive.List
            data-slot="command-list"
            className={cn(
                "no-scrollbar max-h-72 scroll-py-1 overflow-x-hidden overflow-y-auto overscroll-contain p-1 outline-none",
                className,
            )}
            {...props}
        />
    );
}

function CommandEmpty({ className, ...props }: ComponentProps<"div">) {
    return (
        <div
            data-slot="command-empty"
            role="status"
            className={cn(
                "hidden py-6 text-center text-sm font-normal text-muted-foreground in-[[data-slot=command-list]:not(:has([data-slot=command-item]))]:block",
                className,
            )}
            {...props}
        />
    );
}

function CommandGroup({
    className,
    heading,
    children,
    ...props
}: AutocompletePrimitive.Group.Props & { heading?: ReactNode }) {
    return (
        <AutocompletePrimitive.Group
            data-slot="command-group"
            className={cn("flex flex-col pb-1 not-has-data-[slot=command-item]:hidden", className)}
            {...props}
        >
            {heading && (
                <AutocompletePrimitive.GroupLabel
                    data-slot="command-group-heading"
                    className={cn(listLabelClassName, "pt-2")}
                >
                    {heading}
                </AutocompletePrimitive.GroupLabel>
            )}
            {children}
        </AutocompletePrimitive.Group>
    );
}

function CommandSeparator({
    className,
    alwaysRender = false,
    ...props
}: ComponentProps<"div"> & { alwaysRender?: boolean }) {
    const { search } = useCommand();

    if (search && !alwaysRender) {
        return null;
    }

    return (
        <div
            data-slot="command-separator"
            role="separator"
            className={cn("-mx-1 my-1 h-px bg-border", className)}
            {...props}
        />
    );
}

function CommandItem({
    className,
    children,
    value,
    keywords,
    onSelect,
    ...props
}: Omit<AutocompletePrimitive.Item.Props, "value" | "onSelect"> & {
    value?: string;
    keywords?: string[];
    onSelect?: (value: string) => void;
}) {
    const { isMatch } = useCommand();
    const itemValue = value ?? getNodeText(<>{children}</>);

    if (!isMatch(itemValue, keywords)) {
        return null;
    }

    return (
        <AutocompletePrimitive.Item
            data-slot="command-item"
            value={itemValue}
            onClick={() => onSelect?.(itemValue)}
            className={cn(
                listItemClassName,
                "group/command-item text-foreground/80 data-highlighted:text-foreground",
                className,
            )}
            {...props}
        >
            {children}
            <Check className="ms-auto stroke-[2.25px] text-primary opacity-0 group-has-data-[slot=command-shortcut]/command-item:hidden group-data-[checked=true]/command-item:opacity-100" />
        </AutocompletePrimitive.Item>
    );
}

function CommandShortcut({ className, ...props }: ComponentProps<"span">) {
    return (
        <span
            data-slot="command-shortcut"
            className={cn(
                "ms-auto text-xs font-normal tracking-widest text-muted-foreground group-data-highlighted/command-item:text-foreground/80",
                className,
            )}
            {...props}
        />
    );
}

export {
    Command,
    CommandDialog,
    CommandInput,
    CommandList,
    CommandEmpty,
    CommandGroup,
    CommandItem,
    CommandShortcut,
    CommandSeparator,
};
