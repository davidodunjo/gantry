import {
    type TagInputProps,
    tagInputClassName,
    tagInputControlClassName,
    tagInputTagClassName,
    tagInputTagSizes,
} from "@registry/styles/tag-input";
// Tag Input's behaviour, shared by both bases, which pass in their own text input. Enter adds what
// was typed as a tag (trimmed, refused when empty, a duplicate, over maxTags or failing validate).
// Backspace or ArrowLeft at the start of an empty field moves to the last tag; on a tag, Backspace
// or Delete removes it, the arrows move between tags, and ArrowRight past the last returns to the
// field. Each tag's remove button also removes it, as in Untitled's.
import { Tag, TagGroup } from "@registry/styles/tag-parts";
import {
    type ComponentProps,
    type ComponentType,
    type KeyboardEvent,
    type Ref,
    useEffect,
    useRef,
    useState,
} from "react";
import { cn } from "@/lib/utils";

type TextInput = ComponentType<
    Pick<
        ComponentProps<"input">,
        | "id"
        | "disabled"
        | "placeholder"
        | "aria-label"
        | "aria-labelledby"
        | "aria-invalid"
        | "onChange"
        | "onKeyDown"
        | "className"
    > & { value: string; ref?: Ref<HTMLInputElement> }
>;

export function createTagInput(Input: TextInput) {
    function TagInput({
        value: valueProp,
        defaultValue = [],
        onValueChange,
        placeholder,
        size = "default",
        maxTags,
        allowDuplicates = false,
        validate,
        disabled = false,
        name,
        id,
        className,
        "aria-label": ariaLabel,
        "aria-labelledby": ariaLabelledBy,
        "aria-invalid": invalid,
    }: TagInputProps) {
        const [ownValue, setOwnValue] = useState(defaultValue);
        const tags = valueProp ?? ownValue;
        const [text, setText] = useState("");
        const inputRef = useRef<HTMLInputElement>(null);
        const tagsRef = useRef<HTMLDivElement>(null);
        const pendingFocus = useRef<number | null>(null);

        useEffect(() => {
            if (pendingFocus.current === null) return;
            if (pendingFocus.current < 0) inputRef.current?.focus();
            else focusTag(pendingFocus.current);
            pendingFocus.current = null;
        });

        function commit(next: string[]) {
            if (valueProp === undefined) setOwnValue(next);
            onValueChange?.(next);
        }

        function add(raw: string) {
            const tag = raw.trim();
            if (!tag || (!allowDuplicates && tags.includes(tag))) return false;
            if ((maxTags && tags.length >= maxTags) || (validate && !validate(tag))) return false;
            commit([...tags, tag]);
            return true;
        }

        const removeButtons = () => [
            ...(tagsRef.current?.querySelectorAll<HTMLButtonElement>("button") ?? []),
        ];

        function remove(index: number) {
            commit(tags.filter((_, position) => position !== index));
            // Focus moves to the tag that took its place, or back to the field, once it has rendered.
            pendingFocus.current = tags.length > 1 ? Math.min(index, tags.length - 2) : -1;
        }

        function focusTag(index: number) {
            const buttons = removeButtons();
            (
                buttons[Math.max(0, Math.min(index, buttons.length - 1))] ?? inputRef.current
            )?.focus();
        }

        function onInputKeyDown(event: KeyboardEvent<HTMLInputElement>) {
            const atStart =
                event.currentTarget.selectionStart === 0 && event.currentTarget.selectionEnd === 0;
            if (event.key === "Enter") {
                event.preventDefault();
                if (add(text)) setText("");
            } else if (
                (event.key === "Backspace" || event.key === "ArrowLeft") &&
                atStart &&
                tags.length
            ) {
                event.preventDefault();
                focusTag(tags.length - 1);
            }
        }

        function onTagKeyDown(event: KeyboardEvent<HTMLDivElement>) {
            const index = removeButtons().indexOf(event.target as HTMLButtonElement);
            if (index < 0) return;
            if (event.key === "Backspace" || event.key === "Delete") {
                event.preventDefault();
                remove(index);
            } else if (event.key === "ArrowLeft") {
                event.preventDefault();
                focusTag(index - 1);
            } else if (event.key === "ArrowRight") {
                event.preventDefault();
                if (index === tags.length - 1) inputRef.current?.focus();
                else focusTag(index + 1);
            }
        }

        return (
            // Pressing anywhere in the field types into it, as Untitled's does.
            // oxlint-disable-next-line jsx-a11y/click-events-have-key-events, jsx-a11y/no-static-element-interactions -- the input inside takes the keys.
            <div
                data-slot="tag-input"
                data-size={size}
                data-filled={tags.length > 0 || undefined}
                data-disabled={disabled || undefined}
                data-invalid={invalid || undefined}
                className={cn(tagInputClassName(size), className)}
                onClick={(event) =>
                    event.target === event.currentTarget && inputRef.current?.focus()
                }
            >
                {tags.length > 0 && (
                    <TagGroup
                        ref={tagsRef}
                        size={tagInputTagSizes[size]}
                        aria-label={ariaLabel ? `${ariaLabel} tags` : "Tags"}
                        onKeyDown={onTagKeyDown}
                    >
                        {tags.map((tag, index) => (
                            <Tag
                                key={`${tag}-${index}`}
                                disabled={disabled}
                                removeLabel={`Remove ${tag}`}
                                onRemove={() => remove(index)}
                                className={tagInputTagClassName}
                            >
                                {tag}
                            </Tag>
                        ))}
                    </TagGroup>
                )}
                <Input
                    ref={inputRef}
                    id={id}
                    value={text}
                    disabled={disabled}
                    placeholder={tags.length ? undefined : placeholder}
                    aria-label={ariaLabel}
                    aria-labelledby={ariaLabelledBy}
                    aria-invalid={invalid || undefined}
                    onChange={(event) => setText(event.currentTarget.value)}
                    onKeyDown={onInputKeyDown}
                    className={tagInputControlClassName}
                />
                {name &&
                    tags.map((tag) => <input key={tag} type="hidden" name={name} value={tag} />)}
            </div>
        );
    }

    return TagInput;
}
