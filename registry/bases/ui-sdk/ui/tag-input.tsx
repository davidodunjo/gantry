import type { TagInputProps } from "@registry/styles/tag-input";
import { createTagInput } from "@registry/styles/tag-input-parts";
import { Input } from "@ui-sdk/react/input";

// A field that turns what you type into tags: Enter adds one, Backspace removes the last.
const TagInput = createTagInput(Input);

export { TagInput };
export type { TagInputProps };
