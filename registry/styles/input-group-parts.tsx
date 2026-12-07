import type { InputSize } from "@registry/styles/input";
// The parts of Input Group that have no behaviour to swap, shared by the UI SDK and Base UI
// versions: the group, its addons and its text. The control and button differ per base.
import {
    inputGroupAddonAlignClassNames,
    inputGroupAddonClassName,
    inputGroupAttachedClassNames,
    inputGroupClassName,
    inputGroupTextClassName,
} from "@registry/styles/input-group";
import { type ComponentProps, createContext, useContext } from "react";
import { cn } from "@/lib/utils";

const InputGroupContext = createContext<InputSize>("default");

export function useInputGroupSize() {
    return useContext(InputGroupContext);
}

type InputGroupProps = ComponentProps<"div"> & { size?: InputSize };

export function InputGroup({ className, size = "default", ...props }: InputGroupProps) {
    return (
        <InputGroupContext.Provider value={size}>
            <div
                data-slot="input-group"
                data-size={size}
                role="group"
                className={cn(inputGroupClassName, className)}
                {...props}
            />
        </InputGroupContext.Provider>
    );
}

type InputGroupAddonProps = ComponentProps<"div"> & {
    align?: keyof typeof inputGroupAddonAlignClassNames;
    // Untitled's attached addon: a box with a divider where it meets the control.
    attached?: boolean;
};

export function InputGroupAddon({
    className,
    align = "inline-start",
    attached = false,
    ...props
}: InputGroupAddonProps) {
    const size = useInputGroupSize();
    const alignClassName =
        attached && (align === "inline-start" || align === "inline-end")
            ? inputGroupAttachedClassNames[align]
            : inputGroupAddonAlignClassNames[align];

    // A press on an addon's text or icon focuses the control, as Untitled's does. Keyboard users
    // reach the control directly, so the handler adds nothing they need.
    return (
        // oxlint-disable-next-line jsx-a11y/click-events-have-key-events, jsx-a11y/no-noninteractive-element-interactions
        <div
            role="group"
            data-slot="input-group-addon"
            data-align={align}
            className={cn(inputGroupAddonClassName(size), alignClassName, className)}
            onClick={(event) => {
                if ((event.target as HTMLElement).closest("button")) return;
                event.currentTarget.parentElement
                    ?.querySelector<HTMLElement>("input, textarea")
                    ?.focus();
            }}
            {...props}
        />
    );
}

export function InputGroupText({ className, ...props }: ComponentProps<"span">) {
    return (
        <span
            data-slot="input-group-text"
            className={cn(inputGroupTextClassName, className)}
            {...props}
        />
    );
}
