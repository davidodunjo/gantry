import type { InputSize } from "@registry/styles/input";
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

    return (
        // oxlint-disable-next-line jsx-a11y/click-events-have-key-events, jsx-a11y/no-noninteractive-element-interactions
        <div
            role="group"
            data-slot="input-group-addon"
            data-align={align}
            className={cn(inputGroupAddonClassName(size), alignClassName, className)}
            onClick={(event) => {
                if (event.target instanceof Element && event.target.closest("button")) return;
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
