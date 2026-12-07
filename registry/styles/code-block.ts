// Code Block's look. Untitled UI has no code block, so it takes its card surface (12px radius,
// border-secondary ring) filled `bg-secondary`, an optional header with the file name and the
// language on a hairline, and Shiki's github-light / github-dark themes (the `.code-block` rules
// in styles.css) at 13/24 JetBrains Mono. Line numbers are neutral-400 (`text-icon`). The copy
// button is a ghost icon-xs in the corner, in the header when there is one.
export const codeBlockClassName =
    "relative flex min-w-0 flex-col overflow-hidden rounded-xl bg-secondary ring-1 ring-border ring-inset";

export const codeBlockHeaderClassName =
    "flex h-10 shrink-0 items-center gap-2 border-b border-border ps-3 pe-1.5 text-xs leading-4.5 text-muted-foreground";

export const codeBlockTitleClassName =
    "min-w-0 flex-1 truncate font-medium text-secondary-foreground";

export const codeBlockLanguageClassName = "shrink-0 uppercase";

export const codeBlockCopyClassName = "shrink-0 [&_svg]:size-4";

export const codeBlockFloatingCopyClassName = "absolute top-2 right-2 z-10";

export const codeBlockScrollClassName =
    "min-h-0 flex-1 overflow-auto outline-ring focus-visible:outline-2 focus-visible:-outline-offset-2";
