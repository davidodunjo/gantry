import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogHeader,
    DialogTitle,
} from "@registry/bases/ui-sdk/ui/dialog";
import { Tooltip, TooltipContent, TooltipTrigger } from "@registry/bases/ui-sdk/ui/tooltip";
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
import {
    CommandEmpty as CommandEmptyPrimitive,
    CommandGroup as CommandGroupPrimitive,
    CommandGroupLabel,
    CommandInput as CommandInputPrimitive,
    CommandItem as CommandItemPrimitive,
    CommandList as CommandListPrimitive,
    Command as CommandPrimitive,
    CommandSeparator as CommandSeparatorPrimitive,
    CommandShortcut as CommandShortcutPrimitive,
} from "@ui-sdk/react/command";
import { SearchLg, XClose } from "@untitledui/icons";
import { type ComponentProps, createContext, type ReactNode, useContext, useState } from "react";
import { cn } from "@/lib/utils";

// Gantry passes plain class strings, so state functions are left out.
type Styled<Props> = Omit<Props, "className"> & { className?: string };

// Gantry holds the query, unless it's passed in, so the input's clear button can empty it.
const CommandQueryContext = createContext({ query: "", setQuery: (_query: string) => {} });

function Command({
    className,
    query: controlledQuery,
    defaultQuery = "",
    onQueryChange,
    ...props
}: Omit<Styled<ComponentProps<typeof CommandPrimitive>>, "onQueryChange"> & {
    onQueryChange?: (query: string) => void;
}) {
    const [uncontrolledQuery, setUncontrolledQuery] = useState(defaultQuery);
    const query = controlledQuery ?? uncontrolledQuery;

    function setQuery(next: string) {
        setUncontrolledQuery(next);
        onQueryChange?.(next);
    }

    return (
        <CommandQueryContext.Provider value={{ query, setQuery }}>
            <CommandPrimitive
                query={query}
                onQueryChange={(next) => setQuery(next)}
                className={cn(commandClassName, className)}
                {...props}
            />
        </CommandQueryContext.Provider>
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

function CommandInput({
    className,
    ...props
}: Styled<ComponentProps<typeof CommandInputPrimitive>>) {
    const { query, setQuery } = useContext(CommandQueryContext);

    return (
        <div data-slot="command-input-wrapper" className={commandInputWrapperClassName}>
            <SearchLg aria-hidden="true" />
            <CommandInputPrimitive className={cn(commandInputClassName, className)} {...props} />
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

function CommandList({ className, ...props }: Styled<ComponentProps<typeof CommandListPrimitive>>) {
    return <CommandListPrimitive className={cn(commandListClassName, className)} {...props} />;
}

function CommandEmpty({
    className,
    ...props
}: Styled<ComponentProps<typeof CommandEmptyPrimitive>>) {
    return <CommandEmptyPrimitive className={cn(commandEmptyClassName, className)} {...props} />;
}

// cmdk's `heading` becomes UI SDK's group label.
function CommandGroup({
    className,
    heading,
    children,
    ...props
}: Styled<ComponentProps<typeof CommandGroupPrimitive>> & {
    heading?: ReactNode;
    children?: ReactNode;
}) {
    return (
        <CommandGroupPrimitive className={cn(commandGroupClassName, className)} {...props}>
            {heading && (
                <CommandGroupLabel className={commandGroupLabelClassName}>
                    {heading}
                </CommandGroupLabel>
            )}
            {children}
        </CommandGroupPrimitive>
    );
}

function CommandSeparator({
    className,
    ...props
}: Styled<ComponentProps<typeof CommandSeparatorPrimitive>>) {
    return (
        <CommandSeparatorPrimitive
            className={cn(commandSeparatorClassName, className)}
            {...props}
        />
    );
}

// cmdk calls `onSelect` with the item's value; UI SDK passes the event, so Gantry converts it.
function CommandItem({
    className,
    value,
    onSelect,
    ...props
}: Omit<Styled<ComponentProps<typeof CommandItemPrimitive>>, "onSelect"> & {
    onSelect?: (value: string) => void;
}) {
    return (
        <CommandItemPrimitive
            value={value}
            onSelect={onSelect && (() => onSelect(value ?? ""))}
            className={cn(commandItemClassName, className)}
            {...props}
        />
    );
}

function CommandShortcut({
    className,
    ...props
}: Styled<ComponentProps<typeof CommandShortcutPrimitive>>) {
    return (
        <CommandShortcutPrimitive className={cn(commandShortcutClassName, className)} {...props} />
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
