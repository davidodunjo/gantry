import { Input } from "@base-ui/react/input";
import type { TagInputProps } from "@registry/styles/tag-input";
import { createTagInput } from "@registry/styles/tag-input-parts";

// A field that turns what you type into tags: Enter adds one, Backspace removes the last.
const TagInput = createTagInput(Input);

export { TagInput };
export type { TagInputProps };
