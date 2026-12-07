import type { TagInputProps } from "@registry/styles/tag-input";
import { createTagInput } from "@registry/styles/tag-input-parts";
import { Input } from "@ui-sdk/react/input";

const TagInput = createTagInput(Input);

export { TagInput };
export type { TagInputProps };
