// Avatar's look, shared by the UI SDK and Base UI versions. Copied from Untitled UI's Avatar:
// a circle on bg-tertiary with a 0.5px black/16 contrast outline, initials in medium weight,
// a 1px white/32 highlight on photos, and a status dot ringed in the page colour. Sizes follow
// Untitled's xs to 2xl; `default` is Untitled's sm (32px).
export const avatarSizeNames = ["xs", "default", "md", "lg", "xl", "2xl"] as const;

export type AvatarSize = (typeof avatarSizeNames)[number];

export const avatarClassName =
    "group/avatar relative inline-flex shrink-0 rounded-full select-none after:pointer-events-none after:absolute after:inset-0 after:rounded-full after:outline-[0.5px] after:-outline-offset-[0.5px] after:outline-black/16 data-[size=2xl]:size-16 data-[size=default]:size-8 data-[size=lg]:size-12 data-[size=md]:size-10 data-[size=xl]:size-14 data-[size=xs]:size-6 dark:after:outline-white/16 has-[img]:before:pointer-events-none has-[img]:before:absolute has-[img]:before:inset-0 has-[img]:before:z-10 has-[img]:before:rounded-full has-[img]:before:border has-[img]:before:border-white/32 has-[img]:before:mask-[linear-gradient(to_bottom,black_0%,transparent_25%,transparent_75%,black_100%)] has-[img]:data-[size=xs]:before:hidden";

export const avatarImageClassName = "size-full rounded-full object-cover";

export const avatarFallbackClassName =
    "flex size-full items-center justify-center overflow-hidden rounded-full bg-tertiary font-medium text-icon-hover group-data-[size=2xl]/avatar:text-2xl group-data-[size=default]/avatar:text-sm group-data-[size=lg]/avatar:text-lg group-data-[size=md]/avatar:text-base group-data-[size=xl]/avatar:text-xl group-data-[size=xs]/avatar:text-xs [&_svg]:text-icon group-data-[size=2xl]/avatar:[&_svg]:size-8 group-data-[size=default]/avatar:[&_svg]:size-5 group-data-[size=lg]/avatar:[&_svg]:size-7 group-data-[size=md]/avatar:[&_svg]:size-6 group-data-[size=xl]/avatar:[&_svg]:size-8 group-data-[size=xs]/avatar:[&_svg]:size-4";

// A status dot or small mark in the bottom-right corner, ringed in the page colour.
export const avatarBadgeClassName =
    "absolute right-0 bottom-0 z-20 inline-flex items-center justify-center rounded-full ring-[1.5px] ring-background group-data-[size=2xl]/avatar:size-4 group-data-[size=default]/avatar:size-2 group-data-[size=lg]/avatar:size-3 group-data-[size=md]/avatar:size-2.5 group-data-[size=xl]/avatar:size-3.5 group-data-[size=xs]/avatar:size-1.5";

export const avatarStatusClassNames = {
    online: "bg-green-500",
    offline: "bg-neutral-300 dark:bg-neutral-600",
} as const;

// Overlapping avatars: each one gets a ring in the page colour so the overlap reads as a cut.
export const avatarGroupClassName = "flex -space-x-2 *:ring-2 *:ring-background";

export const avatarGroupCountClassName =
    "relative inline-flex size-8 shrink-0 items-center justify-center rounded-full bg-tertiary text-sm font-medium text-icon-hover";
