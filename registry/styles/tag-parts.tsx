import { User01, XClose } from "@untitledui/icons";
import {
    type ComponentProps,
    type KeyboardEvent,
    type ReactNode,
    createContext,
    useContext,
    useState,
} from "react";
import { cn } from "@/lib/utils";
import {
    type TagSize,
    tagAvatarClassName,
    tagCheckboxClassName,
    tagCheckboxClassNames,
    tagCountClassName,
    tagCountClassNames,
    tagDotClassName,
    tagGroupClassName,
    tagRemoveClassName,
    tagRemoveClassNames,
    tagVariants,
} from "./tag";

type SelectionMode = "none" | "single" | "multiple";

type TagGroupContextValue = {
    size: TagSize;
    selectionMode: SelectionMode;
    value: string[];
    toggle: (value: string) => void;
};

const TagGroupContext = createContext<TagGroupContextValue>({
    size: "default",
    selectionMode: "none",
    value: [],
    toggle: () => {},
});

// Padding Untitled trims on the side that holds a checkbox, avatar, dot, count or remove button.
const sidePadding: Record<TagSize, Record<string, string>> = {
    default: {
        checkbox: "ps-1.25",
        avatar: "ps-1",
        dot: "ps-1.5",
        count: "pe-1",
        remove: "pe-1",
    },
    md: {
        checkbox: "ps-1",
        avatar: "ps-1.25",
        dot: "ps-1.75",
        count: "pe-0.75",
        remove: "pe-1",
    },
    lg: {
        checkbox: "ps-1.25",
        avatar: "ps-1.75",
        dot: "ps-2.25",
        count: "pe-1",
        remove: "pe-1",
    },
};

type TagGroupProps = Omit<ComponentProps<"div">, "defaultValue" | "onChange"> & {
    size?: TagSize;
    selectionMode?: SelectionMode;
    value?: string[];
    defaultValue?: string[];
    onValueChange?: (value: string[]) => void;
};

// Tag Group lays tags out and, with `selectionMode`, holds which ones are selected. It has no
// behaviour a primitive supplies, so the UI SDK and Base UI versions are the same markup.
function TagGroup({
    className,
    size = "default",
    selectionMode = "none",
    value: valueProp,
    defaultValue = [],
    onValueChange,
    ...props
}: TagGroupProps) {
    const [innerValue, setInnerValue] = useState(defaultValue);
    const value = valueProp ?? innerValue;

    function toggle(tagValue: string) {
        const isSelected = value.includes(tagValue);
        const next =
            selectionMode === "multiple"
                ? isSelected
                    ? value.filter((item) => item !== tagValue)
                    : [...value, tagValue]
                : isSelected
                  ? []
                  : [tagValue];
        // A single-selection group keeps one tag selected, like Untitled's.
        if (selectionMode === "single" && isSelected) return;
        setInnerValue(next);
        onValueChange?.(next);
    }

    return (
        <TagGroupContext.Provider value={{ size, selectionMode, value, toggle }}>
            <div
                role="group"
                data-slot="tag-group"
                className={cn(tagGroupClassName, className)}
                {...props}
            />
        </TagGroupContext.Provider>
    );
}

type TagProps = Omit<ComponentProps<"div">, "onClick"> & {
    // Identifies the tag in a selectable group.
    value?: string;
    count?: number;
    dot?: boolean;
    avatarSrc?: string;
    disabled?: boolean;
    // Shows a remove button; it is called when pressed.
    onRemove?: () => void;
    removeLabel?: string;
    children?: ReactNode;
};

function Tag({
    className,
    value,
    count,
    dot,
    avatarSrc,
    disabled,
    onRemove,
    removeLabel = "Remove",
    children,
    ...props
}: TagProps) {
    const group = useContext(TagGroupContext);
    const { size } = group;
    const isSelectable = group.selectionMode !== "none" && value !== undefined;
    const isSelected = isSelectable && group.value.includes(value);
    const padding = sidePadding[size];

    function onKeyDown(event: KeyboardEvent<HTMLDivElement>) {
        if (!isSelectable || disabled || event.target !== event.currentTarget) return;
        if (event.key === "Enter" || event.key === " ") {
            event.preventDefault();
            group.toggle(value);
        }
    }

    return (
        // oxlint-disable-next-line jsx-a11y/no-static-element-interactions -- handlers are set only when the tag is selectable (role="checkbox")
        <div
            data-slot="tag"
            data-size={size}
            data-selected={isSelected || undefined}
            data-disabled={disabled || undefined}
            role={isSelectable ? "checkbox" : undefined}
            aria-checked={isSelectable ? isSelected : undefined}
            aria-disabled={disabled || undefined}
            tabIndex={isSelectable && !disabled ? 0 : undefined}
            onClick={isSelectable && !disabled ? () => group.toggle(value) : undefined}
            onKeyDown={onKeyDown}
            className={cn(
                "group/tag",
                tagVariants({ size, selectable: isSelectable }),
                isSelectable && padding.checkbox,
                avatarSrc && padding.avatar,
                dot && padding.dot,
                typeof count === "number" && padding.count,
                onRemove && padding.remove,
                className,
            )}
            {...props}
        >
            {isSelectable && (
                <span
                    aria-hidden="true"
                    className={cn(tagCheckboxClassName, tagCheckboxClassNames[size])}
                >
                    <svg
                        viewBox="0 0 14 14"
                        fill="none"
                        className="size-2.5 opacity-0 transition-opacity group-data-[selected]/tag:opacity-100"
                    >
                        <path
                            d="M11.6666 3.5L5.24992 9.91667L2.33325 7"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                        />
                    </svg>
                </span>
            )}
            {avatarSrc && <TagAvatar src={avatarSrc} />}
            {dot && <span aria-hidden="true" className={tagDotClassName} />}
            {children}
            {typeof count === "number" && (
                <span className={cn(tagCountClassName, tagCountClassNames[size])}>{count}</span>
            )}
            {onRemove && (
                <button
                    type="button"
                    aria-label={removeLabel}
                    disabled={disabled}
                    onClick={(event) => {
                        event.stopPropagation();
                        onRemove();
                    }}
                    className={cn(tagRemoveClassName, tagRemoveClassNames[size])}
                >
                    <XClose aria-hidden="true" />
                </button>
            )}
        </div>
    );
}

function TagAvatar({ src, alt = "" }: { src?: string; alt?: string }) {
    const [isFailed, setIsFailed] = useState(false);

    return (
        <span className={tagAvatarClassName}>
            {src && !isFailed ? (
                <img
                    className="size-full object-cover"
                    src={src}
                    alt={alt}
                    onError={() => setIsFailed(true)}
                />
            ) : (
                <User01 className="size-3 stroke-[2.25px] text-icon" />
            )}
        </span>
    );
}

export { Tag, TagGroup };
