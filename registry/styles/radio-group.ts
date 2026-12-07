// Radio Group's look, shared by the UI SDK and Base UI versions. Copied from Untitled UI's
// RadioButton: the checkbox's box as a circle (16px, 20px at md) with a 6px (8px) white dot inside
// a solid fill when selected. Untitled stacks options 16px apart; Tight makes it 12px.
import { type CheckboxSize, choiceControlClassName } from "@registry/styles/checkbox";

export const radioGroupClassName = "grid w-full gap-3";

const sizeClassNames: Record<CheckboxSize, string> = {
    default: "size-4",
    md: "size-5",
};

export function radioGroupItemClassName(size: CheckboxSize) {
    return `group/radio-group-item ${choiceControlClassName} rounded-full ${sizeClassNames[size]}`;
}

const dotClassNames: Record<CheckboxSize, string> = {
    default: "before:size-1.5",
    md: "before:size-2",
};

export function radioGroupIndicatorClassName(size: CheckboxSize) {
    return `pointer-events-none flex items-center justify-center before:rounded-full before:bg-primary-foreground before:content-[''] ${dotClassNames[size]}`;
}
