import {
    commandFooterClassName,
    commandHintClassName,
    commandKeyClassName,
    commandKeyHintClassName,
    commandTabClassName,
    commandTabsClassName,
} from "@registry/styles/command";
import { type ComponentProps, createContext, useContext, useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

type TabsContextValue = { value: string; setValue: (value: string) => void };

const CommandTabsContext = createContext<TabsContextValue | null>(null);

function CommandTabs({
    value: controlledValue,
    defaultValue = "",
    onValueChange,
    className,
    ...props
}: Omit<ComponentProps<"div">, "defaultValue"> & {
    value?: string;
    defaultValue?: string;
    onValueChange?: (value: string) => void;
}) {
    const [uncontrolledValue, setUncontrolledValue] = useState(defaultValue);
    const value = controlledValue ?? uncontrolledValue;
    const listRef = useRef<HTMLDivElement>(null);

    function setValue(next: string) {
        setUncontrolledValue(next);
        onValueChange?.(next);
    }

    useEffect(() => {
        const command = listRef.current?.closest<HTMLElement>("[data-slot=command]");
        if (!command) return;

        function onKeyDown(event: KeyboardEvent) {
            const { key, target } = event;
            if (
                (key !== "ArrowLeft" && key !== "ArrowRight") ||
                !(target instanceof HTMLInputElement)
            )
                return;
            const atStart = target.selectionStart === 0 && target.selectionEnd === 0;
            const atEnd = target.selectionStart === target.value.length;
            if ((key === "ArrowLeft" && !atStart) || (key === "ArrowRight" && !atEnd)) return;

            const tabs = [
                ...(listRef.current?.querySelectorAll<HTMLElement>("[data-slot=command-tab]") ??
                    []),
            ].map((tab) => tab.dataset.value ?? "");
            const index = tabs.indexOf(value);
            const next = tabs[index + (key === "ArrowLeft" ? -1 : 1)];
            if (next === undefined) return;
            event.preventDefault();
            setUncontrolledValue(next);
            onValueChange?.(next);
        }

        command.addEventListener("keydown", onKeyDown);
        return () => command.removeEventListener("keydown", onKeyDown);
    }, [value, onValueChange]);

    return (
        <CommandTabsContext.Provider value={{ value, setValue }}>
            <div
                ref={listRef}
                data-slot="command-tabs"
                role="tablist"
                className={cn(commandTabsClassName, className)}
                {...props}
            />
        </CommandTabsContext.Provider>
    );
}

function CommandTab({
    value,
    className,
    onClick,
    ...props
}: Omit<ComponentProps<"button">, "value"> & { value: string }) {
    const context = useContext(CommandTabsContext);
    const isSelected = context?.value === value;

    return (
        <button
            type="button"
            role="tab"
            tabIndex={-1}
            data-slot="command-tab"
            data-value={value}
            aria-selected={isSelected}
            className={cn(commandTabClassName, className)}
            onClick={(event) => {
                context?.setValue(value);
                onClick?.(event);
            }}
            {...props}
        />
    );
}

function CommandHint({ className, ...props }: ComponentProps<"span">) {
    return (
        <span data-slot="command-hint" className={cn(commandHintClassName, className)} {...props} />
    );
}

function CommandFooter({ className, ...props }: ComponentProps<"div">) {
    return (
        <div
            data-slot="command-footer"
            className={cn(commandFooterClassName, className)}
            {...props}
        />
    );
}

function CommandKeyHint({
    keys,
    children,
    className,
    ...props
}: ComponentProps<"span"> & { keys: readonly string[] }) {
    return (
        <span
            data-slot="command-key-hint"
            className={cn(commandKeyHintClassName, className)}
            {...props}
        >
            <span className="inline-flex gap-0.5">
                {keys.map((key) => (
                    <kbd key={key} className={commandKeyClassName}>
                        {key}
                    </kbd>
                ))}
            </span>
            {children}
        </span>
    );
}

export { CommandFooter, CommandHint, CommandKeyHint, CommandTab, CommandTabs };
