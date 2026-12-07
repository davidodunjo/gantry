export const messageRoleNames = ["assistant", "user"] as const;

export const messageClassName =
    "group/message flex w-full items-start gap-2.5 data-[role=user]:flex-row-reverse";

export const messageAvatarClassName = "flex shrink-0 items-center pt-0.5";

export const messageContentClassName =
    "flex max-w-[85%] min-w-0 flex-col gap-1 group-data-[role=user]/message:items-end group-data-[role=assistant]/message:items-start";

export const messageMetaClassName =
    "flex items-center gap-2 text-xs leading-4.5 text-muted-foreground [&_[data-name]]:font-medium [&_[data-name]]:text-foreground";

export const messageActionsClassName =
    "-mt-0.5 flex items-center gap-px transition-opacity duration-100 ease-linear focus-within:opacity-100 pointer-fine:opacity-0 pointer-fine:group-hover/message:opacity-100 [&_svg]:opacity-70";
