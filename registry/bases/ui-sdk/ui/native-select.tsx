import {
    nativeSelectClassName,
    nativeSelectIconClassName,
    nativeSelectOptionClassName,
    nativeSelectWrapperClassName,
} from "@registry/styles/native-select";
import type { SelectSize } from "@registry/styles/select";
import { ChevronDown } from "@untitledui/icons";
import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";

type NativeSelectProps = Omit<ComponentProps<"select">, "size"> & { size?: SelectSize };

// The browser's own select has no behaviour to swap, so both bases share this markup.
function NativeSelect({ className, size = "default", ...props }: NativeSelectProps) {
    return (
        <div
            data-slot="native-select-wrapper"
            data-size={size}
            className={cn(nativeSelectWrapperClassName, className)}
        >
            <select
                data-slot="native-select"
                data-size={size}
                className={nativeSelectClassName(size)}
                {...props}
            />
            <ChevronDown
                aria-hidden="true"
                data-slot="native-select-icon"
                className={nativeSelectIconClassName(size)}
            />
        </div>
    );
}

function NativeSelectOption({ className, ...props }: ComponentProps<"option">) {
    return (
        <option
            data-slot="native-select-option"
            className={cn(nativeSelectOptionClassName, className)}
            {...props}
        />
    );
}

function NativeSelectOptGroup({ className, ...props }: ComponentProps<"optgroup">) {
    return (
        <optgroup
            data-slot="native-select-optgroup"
            className={cn(nativeSelectOptionClassName, className)}
            {...props}
        />
    );
}

export { NativeSelect, NativeSelectOptGroup, NativeSelectOption };
