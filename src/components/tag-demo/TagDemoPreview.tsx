import { Tag as BaseTag, TagGroup as BaseTagGroup } from "@registry/bases/base/ui/tag";
import { Tag as UiSdkTag, TagGroup as UiSdkTagGroup } from "@registry/bases/ui-sdk/ui/tag";
import type { TagSize } from "@registry/styles/tag";
import { useState } from "react";
import type { ComponentBase } from "@/configs/componentBases";

export const tagDemoContents = ["text", "dot", "avatar", "count"] as const;
export const tagDemoSelections = ["none", "single", "multiple"] as const;
export const tagDemoRemovable = ["no", "yes"] as const;

type TagDemoPreviewProps = {
    base: ComponentBase;
    size: TagSize;
    content: (typeof tagDemoContents)[number];
    selection: (typeof tagDemoSelections)[number];
    removable: (typeof tagDemoRemovable)[number];
};

const allTags = [
    {
        value: "design",
        label: "Design",
        count: 12,
        avatarSrc: "https://www.untitledui.com/images/avatars/olivia-rhye?fm=webp&q=80",
    },
    {
        value: "product",
        label: "Product",
        count: 8,
        avatarSrc: "https://www.untitledui.com/images/avatars/phoenix-baker?fm=webp&q=80",
    },
    {
        value: "research",
        label: "Research",
        count: 3,
        avatarSrc: "https://www.untitledui.com/images/avatars/lana-steiner?fm=webp&q=80",
    },
];

function TagDemoPreview({ base, size, content, selection, removable }: TagDemoPreviewProps) {
    const isBase = base === "base";
    const Tag = isBase ? BaseTag : UiSdkTag;
    const TagGroup = isBase ? BaseTagGroup : UiSdkTagGroup;
    const [removed, setRemoved] = useState<string[]>([]);

    return (
        <TagGroup
            // Remounts when the mode changes so each starts with its own selection.
            key={selection}
            size={size}
            selectionMode={selection}
            defaultValue={selection === "none" ? [] : ["design"]}
            aria-label="Topics"
            className="max-w-full justify-center"
        >
            {allTags
                .filter((tag) => !removed.includes(tag.value))
                .map((tag) => (
                    <Tag
                        key={tag.value}
                        value={tag.value}
                        dot={content === "dot"}
                        avatarSrc={content === "avatar" ? tag.avatarSrc : undefined}
                        count={content === "count" ? tag.count : undefined}
                        onRemove={
                            removable === "yes"
                                ? () => setRemoved((current) => [...current, tag.value])
                                : undefined
                        }
                        removeLabel={`Remove ${tag.label}`}
                    >
                        {tag.label}
                    </Tag>
                ))}
        </TagGroup>
    );
}

export default TagDemoPreview;
