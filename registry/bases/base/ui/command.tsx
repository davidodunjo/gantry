import { Autocomplete as AutocompletePrimitive } from "@base-ui/react/autocomplete";
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogHeader,
    DialogTitle,
} from "@registry/bases/base/ui/dialog";
import { Tooltip, TooltipContent, TooltipTrigger } from "@registry/bases/base/ui/tooltip";
import {
    commandClassName,
    commandClearClassName,
    commandDialogContentClassName,
    commandEmptyClassName,
    commandGroupClassName,
    commandGroupLabelClassName,
    commandInputClassName,
    commandInputWrapperClassName,
    commandItemClassName,
    commandListClassName,
    commandSeparatorClassName,
    commandShortcutClassName,
} from "@registry/styles/command";
import {
    CommandFooter,
    CommandHint,
    CommandKeyHint,
    CommandTab,
    CommandTabs,
} from "@registry/styles/command-parts";
import { SearchLg, XClose } from "@untitledui/icons";
import {
    Children,
    type ComponentProps,
    createContext,
    isValidElement,
    type ReactNode,
    useContext,
    useState,
} from "react";
import { cn } from "@/lib/utils";

// Gantry passes plain class strings, so state functions are left out.
type Styled<Props> = Omit<Props, "className"> & { className?: string };

// Base UI has no command menu. Its Autocomplete, always open and inline, gives the search field,
// keyboard highlight and Enter; Base UI filters only an `items` array, so Gantry filters shadcn's
// JSX items itself by their text, `value` and `keywords`, as cmdk does.
const CommandContext = createContext({ query: "", setQuery: (_query: string) => {} });

function textOf(node: ReactNode): string {
    if (typeof node === "string" || typeof node === "number") return String(node);
    if (isValidElement<{ children?: ReactNode }>(node)) return textOf(node.props.children);
    return Children.toArray(node).map(textOf).join("");
}

function Command({ className, children, ...props }: ComponentProps<"div">) {
    const [query, setQuery] = useState("");

    return (
        <CommandContext.Provider value={{ query, setQuery }}>
            <AutocompletePrimitive.Root
                open
                inline
                mode="none"
                autoHighlight="always"
                keepHighlight
                value={query}
                onValueChange={(value, details) => {
                    if (details.reason !== "item-press") setQuery(value);
                }}
            >
                <div data-slot="command" className={cn(commandClassName, className)} {...props}>
                    {children}
                </div>
            </AutocompletePrimitive.Root>
        </CommandContext.Provider>
    );
}

function CommandDialog({
    title = "Command palette",
    description = "Search for a command to run.",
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
                className={cn(commandDialogContentClassName, className)}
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

function CommandInput({ className, ...props }: Styled<AutocompletePrimitive.Input.Props>) {
    const { query, setQuery } = useContext(CommandContext);

    return (
        <div data-slot="command-input-wrapper" className={commandInputWrapperClassName}>
            <SearchLg aria-hidden="true" />
            <AutocompletePrimitive.Input
                data-slot="command-input"
                className={cn(commandInputClassName, className)}
                {...props}
            />
            {query && (
                <Tooltip>
                    <TooltipTrigger
                        render={
                            <button
                                type="button"
                                aria-label="Clear search"
                                className={commandClearClassName}
                            />
                        }
                        onClick={(event) => {
                            setQuery("");
                            event.currentTarget.parentElement?.querySelector("input")?.focus();
                        }}
                    >
                        <XClose />
                    </TooltipTrigger>
                    <TooltipContent>Clear search</TooltipContent>
                </Tooltip>
            )}
        </div>
    );
}

function CommandList({ className, ...props }: Styled<AutocompletePrimitive.List.Props>) {
    return (
        <AutocompletePrimitive.List
            data-slot="command-list"
            className={cn(commandListClassName, className)}
            {...props}
        />
    );
}

// Shown while no item matches; CSS hides it as soon as the command holds one.
function CommandEmpty({ className, ...props }: ComponentProps<"div">) {
    return (
        <div
            data-slot="command-empty"
            role="status"
            className={cn(
                commandEmptyClassName,
                "[[data-slot=command]:has([data-slot=command-item])_&]:hidden",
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
}: Styled<AutocompletePrimitive.Group.Props> & { heading?: ReactNode }) {
    return (
        <AutocompletePrimitive.Group
            data-slot="command-group"
            className={cn(
                commandGroupClassName,
                "not-has-[[data-slot=command-item]]:hidden",
                className,
            )}
            {...props}
        >
            {heading && (
                <AutocompletePrimitive.GroupLabel className={commandGroupLabelClassName}>
                    {heading}
                </AutocompletePrimitive.GroupLabel>
            )}
            {children}
        </AutocompletePrimitive.Group>
    );
}

// Separators step aside while searching, as cmdk's do.
function CommandSeparator({ className, ...props }: Styled<AutocompletePrimitive.Separator.Props>) {
    const { query } = useContext(CommandContext);
    if (query) return null;

    return (
        <AutocompletePrimitive.Separator
            data-slot="command-separator"
            className={cn(commandSeparatorClassName, className)}
            {...props}
        />
    );
}

function CommandItem({
    className,
    value,
    keywords = [],
    onSelect,
    children,
    ...props
}: Omit<Styled<AutocompletePrimitive.Item.Props>, "value" | "onSelect"> & {
    value?: string;
    keywords?: string[];
    onSelect?: (value: string) => void;
}) {
    const { query } = useContext(CommandContext);
    const itemValue = value ?? textOf(children);
    const search = query.trim().toLowerCase();
    const matches =
        !search || [itemValue, ...keywords].some((text) => text.toLowerCase().includes(search));
    if (!matches) return null;

    return (
        <AutocompletePrimitive.Item
            data-slot="command-item"
            value={itemValue}
            onClick={() => onSelect?.(itemValue)}
            className={cn(commandItemClassName, className)}
            {...props}
        >
            {children}
        </AutocompletePrimitive.Item>
    );
}

function CommandShortcut({ className, ...props }: ComponentProps<"span">) {
    return (
        <span
            data-slot="command-shortcut"
            className={cn(commandShortcutClassName, className)}
            {...props}
        />
    );
}

export {
    Command,
    CommandDialog,
    CommandEmpty,
    CommandFooter,
    CommandGroup,
    CommandHint,
    CommandInput,
    CommandItem,
    CommandKeyHint,
    CommandList,
    CommandSeparator,
    CommandShortcut,
    CommandTab,
    CommandTabs,
};
