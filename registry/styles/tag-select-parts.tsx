import { cn } from "@/lib/utils";
import { type TagSelectItem, tagSelectAvatarClassName } from "./tag-select";

function TagSelectAvatar({ item, className }: { item: TagSelectItem; className?: string }) {
    return (
        <span aria-hidden="true" className={cn(tagSelectAvatarClassName, className)}>
            {item.avatarUrl ? (
                <img src={item.avatarUrl} alt="" className="size-full object-cover" />
            ) : (
                item.label.charAt(0).toUpperCase()
            )}
        </span>
    );
}

export { TagSelectAvatar };
