// Message's look. A row holds an optional avatar and a column of meta, bubbles and actions. The
// sender's own rows (`role="user"`) sit on the end side; the other party's (`assistant`) on the
// start side, at most 85% wide so a long reply never touches the far edge. Actions are quiet ghost
// `icon-xs` buttons that show on hover or focus inside, and always on touch.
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
